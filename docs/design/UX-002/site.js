/* CMV Portfolio behavior for mockups and prototype. UX-002 reference, plain JS, no dependencies.
   Query params (for review and PNG export): ?theme=light|dark  ?static=1 (no entrance motion)  ?menu=open  ?graph=empty  ?counter=hidden */
(() => {
  const root = document.documentElement;
  const q = new URLSearchParams(location.search);
  root.classList.add('js');
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
  const reduceMq = matchMedia('(prefers-reduced-motion: reduce)');
  const darkMq = matchMedia('(prefers-color-scheme: dark)');

  /* ---- theme ---- */
  const themeBtn = document.getElementById('theme');
  const current = () => root.dataset.theme || (darkMq.matches ? 'dark' : 'light');
  const label = () => themeBtn.setAttribute('aria-label', `Switch to ${current() === 'dark' ? 'light' : 'dark'} theme`);
  function applyTheme(t, save) {
    root.dataset.theme = t;
    if (save) store.set('cmv-theme', t);
    label();
  }
  const saved = q.get('theme') || store.get('cmv-theme');
  if (saved) applyTheme(saved, false); else label(); // no choice yet: follow the system theme
  darkMq.addEventListener('change', label);
  themeBtn.addEventListener('click', () => applyTheme(current() === 'dark' ? 'light' : 'dark', true));

  /* ---- motion ---- */
  if (q.get('static')) document.body.classList.add('no-motion');
  root.classList.toggle('no-motion', !!q.get('static'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  window.cmvSetMotion = on => { root.dataset.motion = on ? 'full' : 'reduce'; if (!on) document.querySelectorAll('.reveal').forEach(el => el.classList.add('in')); };

  /* ---- in-page links: scroll in script so they also work where hash navigation is blocked (data: or sandboxed previews) ---- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
    const id = decodeURIComponent(a.hash.slice(1));
    const el = id === 'top' || !id ? document.body : document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const smooth = !reduceMq.matches && root.dataset.motion !== 'reduce';
    const y = id === 'top' || !id ? 0 : el.getBoundingClientRect().top + scrollY - (nav.offsetHeight + 16);
    scrollTo({ top: Math.max(0, y), behavior: smooth ? 'smooth' : 'auto' });
    if (id && id !== 'top') { clicked = id; setActive(id); } else { clicked = null; setActive('top'); }
    try { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search); } catch {}
    if (el !== document.body) { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
  });

  /* ---- nav: scrolled state, active section ---- */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', scrollY > 8);
    if (!clicked && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) setActive('contact'); // page end: last section is current
  };
  let clicked = null; // section picked by a nav click; holds until the visitor scrolls by hand
  ['wheel', 'touchstart', 'keydown'].forEach(t => addEventListener(t, () => { clicked = null; }, { passive: true }));
  const links = [...document.querySelectorAll('.nav-link, .menu-panel a')];
  const TITLES = { role: 'CMV | Role', projects: 'CMV | Projects', about: 'CMV | About', contact: 'CMV | Contact' };
  const setActive = id => { document.title = TITLES[id] || 'CMV'; links.forEach(a => {
    if (a.hash === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const so = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && !clicked && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => so.observe(s));

  /* ---- mobile menu ---- */
  const menuBtn = document.getElementById('menu-btn'), panel = document.getElementById('menu');
  function setMenu(open) {
    panel.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.querySelector('.i-open').style.display = open ? 'none' : '';
    menuBtn.querySelector('.i-close').style.display = open ? '' : 'none';
    if (open) panel.querySelector('a').focus();
  }
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  panel.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
  matchMedia('(min-width: 641px)').addEventListener('change', m => m.matches && setMenu(false));
  if (q.get('menu') === 'open') setMenu(true);

  /* ---- contribution graph (real public daily counts plus private top-up, see COUNTS) ---- */
  const grid = document.getElementById('graph-grid'), tip = document.getElementById('tip'), box = grid.parentElement;
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const fmt = d => `${MONTHS[d.getMonth()]} ${d.getDate()}`;
  // daily counts from the public GitHub graph (2025-11-30 onward), topped up with private contributions so the last 365 days total 826. Placeholder until the real feed is wired (DEV).
  const COUNTS = [1,1,1,2,1,1,1,1,2,2,2,1,1,1,0,3,2,2,1,1,1,1,3,2,2,1,1,1,1,2,2,2,1,2,1,1,2,2,2,10,1,1,1,2,2,2,1,1,1,1,2,2,2,1,1,6,1,2,2,2,2,1,1,4,2,2,2,1,1,1,1,2,2,2,1,1,1,1,2,2,1,1,1,1,1,2,2,2,1,0,1,1,2,2,2,1,1,1,0,2,2,2,1,1,1,1,4,2,1,1,1,1,11,2,2,2,1,1,1,1,4,2,14,1,1,6,1,2,2,5,4,1,1,1,3,2,2,1,1,1,4,2,5,11,1,4,1,1,2,2,2,1,1,1,1,2,4,3,1,1,1,1,2,2,2,1,1,1,1,2,2,2,1,2,1,1,2,2,2,1,1,1,1,2,2,2,2,0,1,1,1,2,2,1,1,1,1,1,2,2,1,1,1,1,1,2,2,1,1,3,1,1,2,2,1,1,1,1,1,3,2,1,1,1,1,1,2,2,1,1,1,0,4,2,2,1,1,1,1,1,2,2,1,1,1,1,1,2,2,1,1,1,1,1,4,4,1,0,1,1,3,2,2,1,1,1,1,2,2,2,2,1,1,1,1,2,2,1,1,1,1,1,2,2,1,1,1,1,1,2,2,1,1,1,1,1,2,2,1,1,1,21,8,14,4,21,1,7,1,1,2,2,1,1,1,1,1,3,2,1,1,1,1,1,2,1,2,1,1,1,1,2,2,1,1,1,1,1,2,3,1,1,1,2,1,2,2,1,1,1,1,1,2,2,2,31,23,32,1,2,4,19,11,16,15,18,13,3];
  const days = COUNTS.map((n, i) => ({ d: new Date(2025, 10, 30 + i), n }));
  const level = n => n === 0 ? 0 : n <= 2 ? 1 : n <= 5 ? 2 : n <= 9 ? 3 : 4;
  function drawGraph() {
    const weeks = Math.max(8, Math.min(53, Math.floor((grid.closest(".graph").parentElement.clientWidth - 72) / 13))); // as many weeks as fit, like GitHub (10px cells, 3px gap)
    const last = days.slice(-(weeks * 7));
    const off = last[0].d.getDay(), cols = Math.floor((last.length - 1 + off) / 7) + 1; // partial first week
    grid.style.gridTemplateColumns = `auto repeat(${cols}, 10px)`; grid.style.gridAutoRows = '10px'; grid.style.gridTemplateRows = '15px';
    let html = '', total = 0, lastMonth = -1;
    ['Mon', 'Wed', 'Fri'].forEach((l, i) => { html += `<span class="g-label g-day" style="grid-row:${3 + i * 2};grid-column:1" aria-hidden="true">${l}</span>`; });
    last.forEach((x, i) => {
      const w = Math.floor((i + off) / 7), r = x.d.getDay();
      total += x.n;
      if (r === 0 && x.d.getMonth() !== lastMonth && x.d.getDate() <= 7) { lastMonth = x.d.getMonth(); html += `<span class="g-label g-month" style="grid-row:1;grid-column:${w + 2} / span 3" aria-hidden="true">${MONTHS[lastMonth]}</span>`; }
      html += `<button type="button" class="g-cell" tabindex="${i === last.length - 1 ? 0 : -1}" data-l="${level(x.n)}" data-i="${i}" style="grid-row:${r + 2};grid-column:${w + 2}" aria-label="${x.n} contribution${x.n === 1 ? '' : 's'} on ${fmt(x.d)}"></button>`;
    });
    grid.innerHTML = html;
    document.getElementById('graph-total').textContent = days.slice(-365).reduce((s, x) => s + x.n, 0).toLocaleString('en-US');
    grid._last = last;
  }
  function showTip(c) {
    const x = grid._last[+c.dataset.i], r = c.getBoundingClientRect(), b = box.getBoundingClientRect();
    tip.textContent = `${x.n} contribution${x.n === 1 ? '' : 's'} on ${fmt(x.d)}`;
    const half = tip.offsetWidth / 2, cx = r.left - b.left + r.width / 2;
    tip.style.left = Math.min(Math.max(cx, half + 8), b.width - half - 8) + 'px';
    tip.style.top = r.top - b.top + 'px';
    tip.classList.add('show');
  }
  grid.addEventListener('pointerover', e => { const c = e.target.closest('.g-cell'); c && showTip(c); });
  grid.addEventListener('pointerleave', () => tip.classList.remove('show'));
  grid.addEventListener('focusin', e => { const c = e.target.closest('.g-cell'); c && showTip(c); });
  grid.addEventListener('focusout', () => tip.classList.remove('show'));
  grid.addEventListener('keydown', e => {
    const c = e.target.closest('.g-cell'); if (!c) return;
    const cells = [...grid.querySelectorAll('.g-cell')], i = cells.indexOf(c);
    const step = { ArrowRight: 7, ArrowLeft: -7, ArrowDown: 1, ArrowUp: -1, Home: -i, End: cells.length - 1 - i }[e.key];
    if (step === undefined) return; e.preventDefault();
    const n = cells[Math.min(Math.max(i + step, 0), cells.length - 1)]; c.tabIndex = -1; n.tabIndex = 0; n.focus();
  });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(drawGraph, 120); });
  drawGraph();
  window.cmvGraphEmpty = on => { document.getElementById('graph-data').hidden = on; document.getElementById('graph-empty').hidden = !on; };
  if (q.get('graph') === 'empty') window.cmvGraphEmpty(true);

  /* ---- viewer counter (placeholder, real feed is DEV-005) ---- */
  const counter = document.getElementById('counter');
  window.cmvCounter = state => { if (counter) counter.hidden = state === 'hidden'; }; // counter is off the page for now
  if (q.get('counter') === 'hidden') window.cmvCounter('hidden');
})();
