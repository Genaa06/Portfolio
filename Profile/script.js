/* =========================================================================
   GHINA — behaviour
   Renders all content from content.js (window.SITE), then wires interactions.
   ========================================================================= */
(() => {
  'use strict';

  const S = window.SITE;
  const root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } },
    sget: k => { try { return sessionStorage.getItem(k); } catch { return null; } },
    sset: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* ignore */ } }
  };

  let lang = root.dataset.lang === 'ar' ? 'ar' : 'en';
  const L = v => (v && typeof v === 'object' && 'en' in v) ? v[lang] : v;          // pick language
  const T = path => path.split('.').reduce((o, k) => (o ? o[k] : undefined), S.ui[lang]);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>',
    layout: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></svg>',
    server: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>',
    gamepad: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="4"/><path d="M7 11v3M5.5 12.5h3M15.5 12h.01M18 14h.01"/></svg>',
    pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    tool: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0 5 5L22 14l-4 4-2.3-2.3a4 4 0 0 0-5-5L3 18.4 5.6 21l7.7-7.7"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18 9 12l6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    live: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
  };

  /* ---------------------------------------------------------------------
     Rendering
     --------------------------------------------------------------------- */
  const fmtMonth = iso => new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', { month: 'short', year: 'numeric' }).format(new Date(iso + 'T12:00:00'));
  const weeksBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / (7 * 864e5));

  function renderText() {
    $$('[data-t]').forEach(el => { const v = T(el.dataset.t); if (typeof v === 'string') el.textContent = v; });
    $$('[data-t-aria]').forEach(el => { const v = T(el.dataset.tAria); if (v) el.setAttribute('aria-label', v); });
    document.title = T('title');
  }

  function renderHero() {
    $('#heroFacts').innerHTML = T('heroFacts').map(f => `<div><dt>${esc(f.k)}</dt><dd><bdi dir="auto">${esc(f.v)}</bdi></dd></div>`).join('');
  }

  function renderAbout() {
    $('#aboutBody').innerHTML = T('aboutBody').map(p => `<p>${esc(p)}</p>`).join('');
    $('#aboutFacts').innerHTML = T('aboutFacts').map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join('');
  }

  function renderExperience() {
    const x = S.experience;
    const weeks = weeksBetween(x.start, x.end);
    $('#xp').innerHTML = `
      <div class="xp-rail">
        <p class="xp-dates"><time datetime="${x.start}">${esc(fmtMonth(x.start))}</time> — <time datetime="${x.end}">${esc(fmtMonth(x.end))}</time></p>
        <div class="xp-meta">
          <span class="pill">${ICON.clock}${esc(T('duration')(weeks))}</span>
          <span class="pill">${ICON.pin}${esc(L(x.mode))}</span>
        </div>
        <div>
          <div class="xp-progress" aria-hidden="true"><i id="xpBar"></i></div>
          <p class="xp-weeks" aria-hidden="true"><span class="tnum">1</span><span class="tnum">${weeks}</span></p>
        </div>
        <span class="pill pill-amber">${ICON.trophy}${esc(L(x.highlight))}</span>
      </div>
      <div class="xp-main">
        <div>
          <p class="xp-company">${esc(L(x.company))}</p>
          <h3 class="xp-title">${esc(L(x.title))}</h3>
          <p class="xp-sub">${esc(L(x.dept))}</p>
        </div>
        <p class="xp-summary">${esc(L(x.summary))}</p>
        <div>
          <p class="xp-label">${esc(T('respTitle'))}</p>
          <ul class="xp-list">${x.responsibilities.map(r => `<li>${esc(L(r))}</li>`).join('')}</ul>
        </div>
        <div>
          <p class="xp-label">${esc(T('toolsTitle'))}</p>
          <ul class="tags">${x.tools.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
      </div>`;
  }

  function linkHtml(l) {
    const label = l.kind === 'live' ? T('live') : T('code');
    return `<a href="${esc(l.href)}" target="_blank" rel="noopener" class="ext">${esc(label)} ${ICON.arrow}</a>`;
  }

  function renderProjects() {
    let flip = false;
    $('#workGrid').innerHTML = S.projects.map(p => {
      const cls = ['card', p.kind, 'reveal'];
      if (p.featured) { cls.push('featured'); if (flip) cls.push('flip'); flip = !flip; }
      const role = p.role.length ? `<p class="card-role"><b>${esc(T('myRole'))}:</b> ${esc(L(p.role[0]))}</p>` : '';
      const links = p.links.length ? `<div class="card-links">${p.links.map(linkHtml).join('')}</div>` : `<span class="private">${esc(T('noLinks'))}</span>`;
      return `
      <article class="${cls.join(' ')}" data-kind="${p.kind}" id="p-${p.id}">
        <button type="button" class="card-media" data-open="${p.id}" aria-label="${esc(T('details'))}: ${esc(L(p.name))}">
          <img src="${p.image}" width="${p.imageW}" height="${p.imageH}" alt="${esc(L(p.alt))}" loading="lazy" decoding="async">
        </button>
        <div class="card-body">
          <p class="card-type">${esc(L(p.type))}${p.badge ? ` <span class="pill pill-amber card-badge">${ICON[p.badgeIcon] || ''}${esc(L(p.badge))}</span>` : ''}</p>
          <h3 class="card-title">${esc(L(p.name))}</h3>
          <p class="card-short">${esc(L(p.short))}</p>
          ${role}
          <ul class="tags">${p.stack.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
          <div class="card-foot">
            <button type="button" class="btn btn-ghost" data-open="${p.id}">${esc(T('details'))}</button>
            ${links}
          </div>
        </div>
      </article>`;
    }).join('');
    applyFilter(currentFilter, false);
  }

  function renderSkills() {
    $('#skillsGrid').innerHTML = S.skills.map(g => `
      <div class="sk-group reveal">
        <div class="sk-head"><span class="sk-icon">${ICON[g.icon] || ''}</span><h3 class="sk-name">${esc(L(g.name))}</h3></div>
        <div class="sk-items">${g.items.map((it, i) => `<button type="button" aria-pressed="false" data-g="${g.id}" data-i="${i}">${esc(L(it.n))}</button>`).join('')}</div>
      </div>`).join('');
    showUsed(null);
  }

  function showUsed(btn) {
    $$('#skillsGrid button[aria-pressed="true"]').forEach(b => b.setAttribute('aria-pressed', 'false'));
    const skillEl = $('#usedSkill'), list = $('#usedList');
    if (!btn) { skillEl.textContent = '—'; list.innerHTML = `<li class="used-empty">${esc(T('usedPrompt'))}</li>`; return; }
    btn.setAttribute('aria-pressed', 'true');
    const g = S.skills.find(x => x.id === btn.dataset.g), it = g.items[+btn.dataset.i];
    skillEl.textContent = L(it.n);
    const projects = it.uses.map(id => S.projects.find(p => p.id === id)).filter(Boolean);
    list.innerHTML = projects.length
      ? projects.map(p => `<li><button type="button" data-open="${p.id}">${esc(L(p.name))} ${ICON.arrow}</button></li>`).join('')
      : `<li class="used-empty">${esc(T('usedNone'))}</li>`;
  }

  function renderCerts() {
    $('#certList').innerHTML = S.certificates.map(c => `
      <li class="cert">
        <div><p class="cert-name">${esc(L(c.name))}</p><p class="cert-by">${esc(L(c.by))}</p></div>
        <span class="cert-year">${c.year}</span>
        <a class="link-arrow" href="${esc(c.file)}" target="_blank" rel="noopener">${esc(T('view'))}</a>
      </li>`).join('');
  }

  function renderContact() {
    const m = $('#mailLink'); m.href = 'mailto:' + S.person.email; $('#mailText').textContent = S.person.email;
    const g = $('#ghLink'); g.href = S.person.github; $('#ghText').textContent = S.person.githubLabel;
    $('#year').textContent = new Date().getFullYear();
  }

  function renderAll() {
    renderText(); renderHero(); renderAbout(); renderExperience(); renderProjects(); renderSkills(); renderCerts(); renderContact();
    observeReveals();
    updateXpProgress();
    if (modal.open && openId) fillModal(openId);
  }

  /* ---------------------------------------------------------------------
     Language
     --------------------------------------------------------------------- */
  function setLang(next, animate) {
    const apply = () => {
      lang = next; root.lang = next; root.dir = next === 'ar' ? 'rtl' : 'ltr'; root.dataset.lang = next;
      store.set('lang', next); renderAll(); moveIndicator();
    };
    if (!animate || reduce) { apply(); return; }
    root.classList.add('swapping');
    setTimeout(() => { apply(); requestAnimationFrame(() => root.classList.remove('swapping')); }, 220);
  }
  $('#langToggle').addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar', true));

  /* ---------------------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------------------- */
  const revealIO = reduce ? null : new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const sibs = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('reveal')) : [];
      el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 5) * 70}ms`;
      el.classList.add('in'); revealIO.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  function observeReveals() {
    $$('.reveal:not(.in)').forEach(el => reduce ? el.classList.add('in') : revealIO.observe(el));
  }

  /* ---------------------------------------------------------------------
     Navigation: hide on scroll down, active section indicator, mobile menu
     --------------------------------------------------------------------- */
  const nav = $('#nav'), navLinks = $('#navLinks'), indicator = $('.nav-indicator'), menuBtn = $('#menuToggle');
  let lastY = scrollY;
  function onScrollNav() {
    const y = scrollY;
    nav.classList.toggle('solid', y > 24);
    const menuOpen = navLinks.classList.contains('open');
    nav.classList.toggle('hide', !menuOpen && y > 400 && y > lastY + 4);
    if (y < lastY - 4 || y < 400) nav.classList.remove('hide');
    lastY = y;
  }
  function moveIndicator() {
    const a = $('#navLinks a[aria-current="true"]');
    if (!a || innerWidth < 1024) { indicator.style.opacity = 0; return; }
    const r = a.getBoundingClientRect(), pr = navLinks.getBoundingClientRect();
    indicator.style.width = (r.width - 24) + 'px';
    indicator.style.transform = `translateX(${r.left - pr.left + 12}px)`;
    indicator.style.opacity = 1;
  }
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      $$('#navLinks a').forEach(a => a.setAttribute('aria-current', a.hash === '#' + e.target.id ? 'true' : 'false'));
      moveIndicator();
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach(s => spy.observe(s));

  const setMenu = open => {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    $('[data-t="menu"]', menuBtn).textContent = open ? T('close') : T('menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
  addEventListener('resize', () => { if (innerWidth >= 1024 && navLinks.classList.contains('open')) setMenu(false); moveIndicator(); }, { passive: true });

  /* ---------------------------------------------------------------------
     Project filters (state kept in the URL: ?work=game|web)
     --------------------------------------------------------------------- */
  const params = new URLSearchParams(location.search);
  let currentFilter = ['game', 'web'].includes(params.get('work')) ? params.get('work') : 'all';
  function applyFilter(f, updateUrl = true) {
    currentFilter = f;
    $$('#filters button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.filter === f)));
    $$('#workGrid .card').forEach(c => {
      const show = f === 'all' || c.dataset.kind === f;
      c.classList.toggle('is-hidden', !show);
      c.classList.remove('solo');
    });
    // keep the grid balanced: an odd regular card left alone takes the full row
    const regular = $$('#workGrid .card:not(.featured):not(.is-hidden)');
    if (regular.length % 2 === 1) regular[regular.length - 1].classList.add('solo');
    if (updateUrl) {
      const u = new URL(location.href);
      f === 'all' ? u.searchParams.delete('work') : u.searchParams.set('work', f);
      history.replaceState(null, '', u);
    }
  }
  $('#filters').addEventListener('click', e => { const b = e.target.closest('button[data-filter]'); if (b) applyFilter(b.dataset.filter); });
  $('#filters').addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    const tabs = $$('#filters button'), i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const dir = (e.key === 'ArrowRight') !== (lang === 'ar') ? 1 : -1;
    const n = tabs[(i + dir + tabs.length) % tabs.length]; n.focus(); applyFilter(n.dataset.filter);
  });

  /* ---------------------------------------------------------------------
     Project dialog (deep link: #project-<id>)
     --------------------------------------------------------------------- */
  const modal = $('#modal'), modalInner = $('#modalInner');
  let openId = null, returnFocus = null;

  function fillModal(id) {
    const i = S.projects.findIndex(p => p.id === id); if (i < 0) return;
    const p = S.projects[i], prev = S.projects[(i - 1 + S.projects.length) % S.projects.length], next = S.projects[(i + 1) % S.projects.length];
    const section = (label, items) => items.length ? `<div><p class="m-label">${esc(label)}</p><ul class="m-list">${items.map(x => `<li>${esc(L(x))}</li>`).join('')}</ul></div>` : '';
    modalInner.innerHTML = `
      <div class="m-media">
        <img src="${p.image}" width="${p.imageW}" height="${p.imageH}" alt="${esc(L(p.alt))}">
        <button type="button" class="m-close" data-close aria-label="${esc(T('close'))}">${ICON.close}</button>
      </div>
      <div class="m-body">
        <div class="m-head">
          <p class="card-type">${esc(L(p.type))}</p>
          <h2 class="m-title" id="modalTitle">${esc(L(p.name))}</h2>
          <p class="card-short">${esc(L(p.short))}</p>
        </div>
        <div class="m-grid">
          <div class="m-main" style="display:grid;gap:1.5rem">
            ${section(T('myRole'), p.role)}
            ${section(T('highlights'), p.highlights)}
          </div>
          <div class="m-side">
            <div><p class="m-label">${esc(T('stack'))}</p><ul class="tags">${p.stack.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
            <div><p class="m-label">${esc(T('statusLabel'))}</p><p class="m-status">${esc(L(p.status))}</p></div>
            ${p.links.length ? `<div class="card-links">${p.links.map(linkHtml).join('')}</div>` : `<p class="private">${esc(T('noLinks'))}</p>`}
          </div>
        </div>
        <div class="m-nav">
          <button type="button" data-goto="${prev.id}">${ICON.prev}<span>${esc(T('prev'))}: ${esc(L(prev.name))}</span></button>
          <button type="button" data-goto="${next.id}"><span>${esc(T('next'))}: ${esc(L(next.name))}</span>${ICON.next}</button>
        </div>
      </div>`;
    modalInner.scrollTop = 0;
  }
  function openModal(id, fromEl) {
    if (!S.projects.some(p => p.id === id)) return;
    openId = id; returnFocus = fromEl || document.activeElement;
    fillModal(id);
    if (!modal.open) modal.showModal();
    $('[data-close]', modal).focus();
    history.replaceState(null, '', '#project-' + id);
    document.body.style.overflow = 'hidden';
  }
  function closeModal() { if (modal.open) modal.close(); }
  modal.addEventListener('close', () => {
    openId = null; document.body.style.overflow = '';
    history.replaceState(null, '', location.pathname + location.search);
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
  });
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('[data-close]')) return closeModal();
    const g = e.target.closest('[data-goto]'); if (g) openModal(g.dataset.goto, returnFocus);
  });
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (!o) return;
    openModal(o.dataset.open, o);
  });
  addEventListener('keydown', e => {
    if (!modal.open) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const i = S.projects.findIndex(p => p.id === openId);
      const step = (e.key === 'ArrowRight') !== (lang === 'ar') ? 1 : -1;
      openModal(S.projects[(i + step + S.projects.length) % S.projects.length].id, returnFocus);
    }
  });

  /* ---------------------------------------------------------------------
     Skills: which projects used a skill
     --------------------------------------------------------------------- */
  const skillsGrid = $('#skillsGrid');
  skillsGrid.addEventListener('click', e => { const b = e.target.closest('button[data-g]'); if (b) showUsed(b); });
  if (finePointer) skillsGrid.addEventListener('pointerover', e => { const b = e.target.closest('button[data-g]'); if (b) showUsed(b); });
  skillsGrid.addEventListener('focusin', e => { const b = e.target.closest('button[data-g]'); if (b) showUsed(b); });

  /* ---------------------------------------------------------------------
     Copy email + toast
     --------------------------------------------------------------------- */
  const toast = $('#toast'); let toastT;
  const showToast = msg => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('show'), 2200); };
  $('#copyEmail').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(S.person.email); showToast(T('copied')); }
    catch { showToast(T('copyFail') + ': ' + S.person.email); }
  });

  /* ---------------------------------------------------------------------
     Experience progress (fills while the card scrolls through view)
     --------------------------------------------------------------------- */
  function updateXpProgress() {
    const bar = $('#xpBar'), card = $('#xp'); if (!bar || !card) return;
    if (reduce) { bar.style.setProperty('--p', 1); return; }
    const r = card.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (r.height + vh * .3)));
    bar.style.setProperty('--p', p.toFixed(3));
  }

  /* ---------------------------------------------------------------------
     GPA gauge
     --------------------------------------------------------------------- */
  (function gauge() {
    const arc = $('#gaugeArc'), num = $('#gaugeNum'), C = 2 * Math.PI * 52, val = 4.89, max = 5;
    const set = t => { arc.style.strokeDashoffset = C * (1 - (val / max) * t); num.textContent = (val * t).toFixed(2); };
    if (reduce) { set(1); return; }
    set(0);
    new IntersectionObserver((en, io) => {
      if (!en[0].isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const step = now => { const t = Math.min(1, (now - t0) / 1100); set(1 - Math.pow(1 - t, 3)); if (t < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: .6 }).observe($('.gauge'));
  })();

  /* ---------------------------------------------------------------------
     Pointer effects: cursor, magnetic buttons, card tilt, hero glow, footer light
     --------------------------------------------------------------------- */
  const pointer = { x: innerWidth / 2, y: innerHeight / 2 };
  if (finePointer && !reduce) {
    const cur = $('#cursor'), dot = $('.cursor-dot'), ring = $('.cursor-ring'), label = $('.cursor-label');
    cur.classList.add('on'); cur.style.opacity = 0; document.body.classList.add('has-cursor');
    let rx = pointer.x, ry = pointer.y;
    addEventListener('pointermove', e => {
      if (cur.style.opacity === '0') { cur.style.opacity = 1; rx = e.clientX; ry = e.clientY; }
      pointer.x = e.clientX; pointer.y = e.clientY;
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const media = e.target.closest('.card-media');
      cur.classList.toggle('view', !!media);
      label.textContent = media ? T('details') : '';
      cur.classList.toggle('hover', !media && !!e.target.closest('a, button, [role="tab"]'));
    }, { passive: true });
    document.addEventListener('pointerleave', () => cur.style.opacity = 0);
    document.addEventListener('pointerenter', () => cur.style.opacity = 1);
    (function follow() {
      rx += (pointer.x - rx) * .2; ry += (pointer.y - ry) * .2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(follow);
    })();

    // magnetic buttons
    document.addEventListener('pointermove', e => {
      $$('.magnetic').forEach(m => {
        const r = m.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy), reach = Math.max(r.width, r.height) * .9;
        m.style.transform = d < reach ? `translate(${dx * .22}px, ${dy * .3}px)` : '';
        m.style.transition = d < reach ? 'transform .12s ease-out' : 'transform .45s var(--ease)';
      });
    }, { passive: true });

    // card tilt (media only)
    document.addEventListener('pointermove', e => {
      const media = e.target.closest('.card-media');
      $$('.card-media img').forEach(img => { if (!media || !media.contains(img)) img.style.translate = ''; });
      if (!media) return;
      const r = media.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      $('img', media).style.translate = `${px * -14}px ${py * -10}px`;
    }, { passive: true });

    // footer spotlight
    const fw = $('#footerWord');
    fw.parentElement.addEventListener('pointermove', e => {
      const r = fw.getBoundingClientRect();
      fw.style.setProperty('--fx', (e.clientX - r.left) + 'px'); fw.style.setProperty('--fy', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ---------------------------------------------------------------------
     Hero core: Fibonacci point sphere + orbit rings + tool labels
     --------------------------------------------------------------------- */
  const core = (function () {
    const canvas = $('#core'), ctx = canvas.getContext('2d');
    const hero = $('.hero'), glow = $('.hero-glow');
    let W = 0, H = 0, dpr = 1, pts = [], running = false, visible = true, t = 0;
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    const mouse = { x: -9999, y: -9999, active: false };
    const labels = ['Unity', 'C#', 'PHP', 'MySQL'];

    function build() {
      const n = innerWidth < 768 ? 520 : 900, ga = Math.PI * (3 - Math.sqrt(5));
      pts = [];
      for (let i = 0; i < n; i++) {
        const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), th = ga * i;
        pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
      }
    }
    function size() {
      const r = canvas.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2);
      W = canvas.width = Math.round(r.width * dpr); H = canvas.height = Math.round(r.height * dpr);
    }
    const rot = (p, ax, ay) => {
      let [x, y, z] = p;
      const cy = Math.cos(ay), sy = Math.sin(ay); [x, z] = [x * cy - z * sy, x * sy + z * cy];
      const cx = Math.cos(ax), sx = Math.sin(ax); [y, z] = [y * cx - z * sx, y * sx + z * cx];
      return [x, y, z];
    };
    function draw() {
      ctx.clearRect(0, 0, W, H);
      const R = Math.min(W, H) * .23, cx = W / 2, cy = H / 2, cam = 5;
      tilt.x += (tilt.tx - tilt.x) * .06; tilt.y += (tilt.ty - tilt.y) * .06;
      const ay = t * .25 + tilt.y, ax = -.35 + tilt.x;
      const proj = v => { const s = cam / (cam - v[2]); return [cx + v[0] * R * s, cy + v[1] * R * s, s, v[2]]; };

      // inner warm glow
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.3);
      g.addColorStop(0, 'rgba(255,181,71,.16)'); g.addColorStop(.6, 'rgba(165,149,255,.05)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      // orbit rings (back halves first, then sphere, then front halves)
      const rings = [
        { r: 1.3, inc: .45, spin: t * .5, phase: 0 },
        { r: 1.52, inc: -.62, spin: -t * .32, phase: 1.3 }
      ];
      const ringPoint = (ring, a) => {
        const p = [Math.cos(a) * ring.r, 0, Math.sin(a) * ring.r];
        const q = rot(p, ring.inc, ring.phase);
        return proj(rot(q, ax * .5, ay * .4));
      };
      const drawRing = (ring, front) => {
        ctx.lineWidth = 1 * dpr;
        for (let i = 0; i < 160; i++) {
          const a0 = (i / 160) * Math.PI * 2, a1 = ((i + 1) / 160) * Math.PI * 2;
          const p0 = ringPoint(ring, a0), p1 = ringPoint(ring, a1);
          if ((p0[3] > 0) !== front) continue;
          const d = (p0[3] + 1.6) / 3.2;
          ctx.strokeStyle = `rgba(255,208,138,${(.06 + d * .22).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
        }
      };
      rings.forEach(r => drawRing(r, false));

      // sphere points
      const mx = mouse.x * dpr, my = mouse.y * dpr, reach = R * .7;
      for (const p of pts) {
        const v = rot(p, ax, ay), [px, py, s, z] = proj(v);
        const depth = (z + 1) / 2;
        let size = (.6 + depth * 1.7) * dpr * s;
        let a = .14 + depth * .7;
        let warm = depth;
        if (mouse.active) {
          const dd = Math.hypot(px - mx, py - my);
          if (dd < reach && z > -.2) { const k = 1 - dd / reach; size *= 1 + k * 1.6; a = Math.min(1, a + k * .6); warm = Math.min(1, warm + k); }
        }
        const r = Math.round(165 + warm * 90), gg = Math.round(149 + warm * 32), b = Math.round(255 - warm * 184);
        ctx.fillStyle = `rgba(${r},${gg},${b},${a.toFixed(3)})`;
        ctx.beginPath(); ctx.arc(px, py, size, 0, 6.2832); ctx.fill();
      }

      rings.forEach(r => drawRing(r, true));

      // spark travelling on ring 0, with a short trail
      for (let k = 0; k < 14; k++) {
        const p = ringPoint(rings[0], t * 1.1 - k * .035);
        ctx.fillStyle = `rgba(255,181,71,${(1 - k / 14) * (p[3] > -.4 ? .9 : .35)})`;
        ctx.beginPath(); ctx.arc(p[0], p[1], (3.2 - k * .18) * dpr, 0, 6.2832); ctx.fill();
      }

      // tool labels riding ring 1
      ctx.font = `${Math.round(12 * dpr)}px "Readex Pro", system-ui, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'ltr';
      labels.forEach((txt, i) => {
        const p = ringPoint(rings[1], rings[1].spin + i * (Math.PI / 2));
        const d = (p[3] + 1.6) / 3.2;
        const tw = ctx.measureText(txt).width + 18 * dpr, th = 24 * dpr;
        ctx.globalAlpha = .25 + d * .75;
        ctx.fillStyle = 'rgba(22,19,44,.92)'; ctx.strokeStyle = 'rgba(255,208,138,.45)'; ctx.lineWidth = 1 * dpr;
        roundRect(p[0] - tw / 2, p[1] - th / 2, tw, th, 7 * dpr); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#FFD08A'; ctx.fillText(txt, p[0], p[1] + .5 * dpr);
        ctx.globalAlpha = 1;
      });
    }
    function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
    let last = 0;
    function loop(now) {
      if (!running) return;
      const dt = Math.min(50, now - (last || now)); last = now; t += dt / 1000;
      draw(); requestAnimationFrame(loop);
    }
    function start() { if (running || reduce) return; running = true; last = 0; requestAnimationFrame(loop); }
    function stop() { running = false; }

    hero.addEventListener('pointermove', e => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true;
      tilt.ty = ((e.clientX / innerWidth) - .5) * .9; tilt.tx = ((e.clientY / innerHeight) - .5) * .6;
      const hr = hero.getBoundingClientRect();
      glow.style.setProperty('--gx', (e.clientX - hr.left) + 'px'); glow.style.setProperty('--gy', (e.clientY - hr.top) + 'px');
      if (reduce) draw();
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { mouse.active = false; tilt.tx = tilt.ty = 0; });

    new IntersectionObserver(en => { visible = en[0].isIntersecting; visible && !document.hidden ? start() : stop(); }).observe(hero);
    document.addEventListener('visibilitychange', () => { document.hidden ? stop() : visible && start(); });
    new ResizeObserver(() => { size(); if (!running) draw(); }).observe(canvas);

    build(); size(); t = 1.2; draw();
    return { start, rebuild: () => { build(); draw(); } };
  })();
  let lastW = innerWidth;
  addEventListener('resize', () => { if ((innerWidth < 768) !== (lastW < 768)) core.rebuild(); lastW = innerWidth; }, { passive: true });

  /* ---------------------------------------------------------------------
     Scroll handler (one rAF per frame)
     --------------------------------------------------------------------- */
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      onScrollNav(); updateXpProgress();
      if (!reduce && scrollY < innerHeight) {   // light parallax on the hero object
        $('.hero-core').style.transform = `translate3d(0, ${scrollY * .12}px, 0)`;
      }
      ticking = false;
    });
  }, { passive: true });

  /* ---------------------------------------------------------------------
     Boot: render → loader (once per session) → reveal name
     --------------------------------------------------------------------- */
  renderAll();
  onScrollNav();

  const loader = $('#loader');
  const reveal = () => { root.classList.add('ready'); };
  if (reduce || store.sget('seen')) {
    reveal();
  } else {
    store.sset('seen', '1');
    loader.classList.add('on');
    const done = () => { loader.classList.add('out'); reveal(); setTimeout(() => loader.remove(), 500); };
    const minT = new Promise(r => setTimeout(r, 1050));
    const fonts = (document.fonts && document.fonts.ready) ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2000))]) : Promise.resolve();
    Promise.all([minT, fonts]).then(done);
  }

  // deep link to a project
  const m = location.hash.match(/^#project-(.+)$/);
  if (m) setTimeout(() => openModal(decodeURIComponent(m[1]), null), reduce ? 0 : 600);
})();
