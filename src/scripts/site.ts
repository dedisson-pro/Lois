// Client behaviour for every page (plain TypeScript, no framework).
// Same interactions as the approved v4 mockup, adapted to real pages:
// curtain between pages, FR/EN switch that keeps your place, rotating roles, voice demos,
// video cards, translation pairs, mobile booking bar, wall parallax, cursor bubble, contact form.

type Dict = Record<string, string>;

const doc = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lang: 'fr' | 'en' = doc.lang === 'en' ? 'en' : 'fr';
const L = (fr: string, en: string) => (lang === 'en' ? en : fr);
const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));
const isHome = !!$('.hero');
const store = {
  get(k: string) { try { return sessionStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } },
  del(k: string) { try { sessionStorage.removeItem(k); } catch { /* private mode */ } },
};

/** run a scroll change without the CSS smooth scrolling */
function jump(fn: () => void) {
  const st = doc.style, b = st.scrollBehavior;
  st.scrollBehavior = 'auto'; fn(); st.scrollBehavior = b;
}

/* ---------- menu ---------- */
const links = $('#links')!, burger = $('#burger')!;
burger.addEventListener('click', () => {
  const o = links.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(o));
  mbarCheck();
});
function closeMenu() {
  links.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}

/* active link on the home page follows the #section */
function setActive() {
  if (!isHome) return;
  const h = location.hash;
  $$<HTMLAnchorElement>('.links > a, .dd a').forEach((a) => {
    const u = new URL(a.href);
    const here = u.pathname === location.pathname;
    a.classList.toggle('on', here && (h ? u.hash === h : !u.hash && !a.classList.contains('dd-top')));
  });
}
addEventListener('hashchange', setActive);

/* ---------- curtain between pages ---------- */
const curtain = $('#curtain')!, ctitle = $('#ctitle')!;
const titles: Dict = JSON.parse($('#titles')?.textContent || '{}');
addEventListener('pageshow', (e) => { if (e.persisted) curtain.className = ''; });

/* ---------- FR / EN switch: same page, same place ---------- */
const HASH_MAP: Dict = { realisations: 'work', 'a-propos': 'about', work: 'realisations', about: 'a-propos' };
const blocks = () => $$('main > *, body > footer');
function switchLang(u: URL) {
  const bs = blocks();
  let i = 0;
  bs.forEach((b, k) => { if (b.getBoundingClientRect().top <= 1) i = k; });
  const off = bs.length ? -bs[i].getBoundingClientRect().top : 0;
  const h = location.hash.slice(1);
  store.set('lois-pos', JSON.stringify({ path: u.pathname, i, off, hash: h ? HASH_MAP[h] || h : '' }));
  stopMedia();
  location.href = u.pathname;
}
(function restorePlace() {
  const raw = store.get('lois-pos');
  if (!raw) return;
  store.del('lois-pos');
  try {
    const p = JSON.parse(raw);
    if (p.path !== location.pathname) return;
    const b = blocks()[p.i];
    if (b) jump(() => scrollTo(0, b.getBoundingClientRect().top + scrollY + (p.off || 0)));
    // put the #section back in the address once loaded (earlier, the browser would jump to it)
    if (p.hash) {
      const setHash = () => { history.replaceState(null, '', '#' + p.hash); setActive(); };
      if (document.readyState === 'complete') setHash(); else addEventListener('load', () => setTimeout(setHash, 0), { once: true });
    }
  } catch { /* ignore */ }
})();

/* one listener for every internal link */
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]');
  if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || /\.[a-z0-9]{2,4}$/i.test(u.pathname)) return;
  closeMenu();
  if (a.closest('.lang')) {
    e.preventDefault();
    if (u.pathname !== location.pathname) switchLang(u);
    return;
  }
  const samePage = u.pathname === location.pathname && u.search === location.search;
  if (samePage) {
    if (!u.hash) {
      e.preventDefault();
      history.pushState(null, '', u.pathname);
      scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      setActive();
    } else if (u.hash === location.hash) {
      // same anchor again: scroll back to it
      e.preventDefault();
      document.getElementById(decodeURIComponent(u.hash.slice(1)))?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
    return; // other anchors of this page: native smooth scroll
  }
  stopMedia();
  if (reduce) return;
  e.preventDefault();
  const title = titles[u.pathname + u.hash] ?? titles[u.pathname] ?? '';
  store.set('lois-curtain', title);
  ctitle.textContent = title;
  curtain.className = 'in';
  setTimeout(() => { location.href = u.href; }, 480);
});

/* ---------- rotating roles (home) ---------- */
const rot = $('#rot');
if (rot && !reduce) {
  const roles: string[] = JSON.parse(rot.dataset.roles || '[]');
  let rotI = 0;
  setInterval(() => {
    rot.classList.add('out');
    setTimeout(() => { rotI = (rotI + 1) % roles.length; rot.textContent = roles[rotI]; rot.classList.remove('out'); }, 350);
  }, 2200);
}

/* ---------- work rail ---------- */
const rail = $('#rail');
if (rail) {
  $('#prev')?.addEventListener('click', () => rail.scrollBy({ left: -340, behavior: 'smooth' }));
  $('#next')?.addEventListener('click', () => rail.scrollBy({ left: 340, behavior: 'smooth' }));
}

/* ---------- videos ---------- */
$$<HTMLButtonElement>('.card button.play').forEach((b) => {
  b.addEventListener('click', () => {
    const v = b.parentElement!.querySelector('video')!;
    $$<HTMLVideoElement>('video').forEach((o) => { if (o !== v) o.pause(); });
    stopAll();
    v.controls = true;
    v.play();
    b.hidden = true;
  });
});

/* ---------- translation pairs ---------- */
$$('.pair').forEach((b) => {
  b.setAttribute('aria-pressed', 'false');
  b.addEventListener('click', () => {
    const on = b.classList.toggle('on');
    b.setAttribute('aria-pressed', String(on));
    b.querySelector('.lg')!.textContent = on ? 'EN' : 'FR';
  });
});

/* ---------- services accordion: the hovered one stays open ---------- */
const hats = $$('.hat');
hats.forEach((h) => h.addEventListener('mouseenter', () => {
  hats.forEach((x) => x.classList.remove('active'));
  h.classList.add('active');
}));

/* ---------- contact: copy the address, preselect the service, send by email ---------- */
const copy = $<HTMLButtonElement>('#copy');
copy?.addEventListener('click', () => {
  const box = $('#mailaddr')!, addr = box.textContent || '';
  const label = copy.textContent;
  const done = () => { copy.textContent = copy.dataset.done || ''; setTimeout(() => { copy.textContent = label; }, 1600); };
  const select = () => { const r = document.createRange(); r.selectNodeContents(box); const s = getSelection()!; s.removeAllRanges(); s.addRange(r); };
  try { navigator.clipboard.writeText(addr).then(done, select); } catch { select(); }
});

const RADIO: Dict = { 'voix-off': 's1', contenu: 's5', traduction: 's3', formation: 's4', mc: 's2' };
const wanted = new URLSearchParams(location.search).get('service');
if (wanted && RADIO[wanted]) {
  const rb = document.getElementById(RADIO[wanted]) as HTMLInputElement | null;
  if (rb) rb.checked = true;
}
if (location.search && isHome) history.replaceState(null, '', location.pathname + location.hash);
setActive();

const form = $<HTMLFormElement>('#form');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const note = $('#fnote')!;
  const val = (id: string) => ($<HTMLInputElement>('#' + id)?.value || '').trim();
  const name = val('f-name'), mail = val('f-mail'), date = val('f-date'), msg = val('f-msg');
  const checked = form.querySelector<HTMLInputElement>('input[name=svc]:checked');
  const svc = checked ? (form.querySelector(`label[for="${checked.id}"]`)?.textContent || '').trim() : '';
  if (!msg) {
    note.textContent = L('Décrivez votre projet en quelques mots.', 'Please describe your project in a few words.');
    $('#f-msg')?.focus();
    return;
  }
  if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
    note.textContent = L('Vérifiez votre adresse email.', 'Please check your email address.');
    $('#f-mail')?.focus();
    return;
  }
  const day = date ? new Date(date + 'T12:00:00').toLocaleDateString(lang === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const subject = L('Demande via le site · ', 'Request from the website · ') + svc + (name ? ' · ' + name : '');
  const body = [
    L('Bonjour Loïs,', 'Hello Loïs,'),
    '',
    msg,
    '',
    L('Service : ', 'Service: ') + svc,
    day ? L('Date : ', 'Date: ') + day : '',
    name ? L('Nom : ', 'Name: ') + name : '',
    mail ? L('Email : ', 'Email: ') + mail : '',
  ].filter((x, i) => x !== '' || i < 4).join('\n');
  const to = form.dataset.email || '';
  location.href = 'mailto:' + to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  note.textContent = L(
    `Votre messagerie s'ouvre avec la demande prête à envoyer. Rien ne s'ouvre ? Écrivez à ${to}.`,
    `Your email app opens with the request ready to send. Nothing opened? Write to ${to}.`,
  );
});

/* ---------- voice-over demos ---------- */
const ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>';
const ICON_PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>';
type Player = { el: HTMLElement; audio: HTMLAudioElement; cv: HTMLCanvasElement; peaks: number[] };
const players: Player[] = [];
$$('.demo').forEach((el) => {
  const audio = new Audio();
  audio.preload = 'none';
  audio.src = el.dataset.src || '';
  const btn = el.querySelector<HTMLButtonElement>('.pp')!, cv = el.querySelector('canvas')!, tm = el.querySelector('time')!;
  const total = tm.textContent || '';
  let peaks: number[] = [];
  try { peaks = JSON.parse(el.dataset.peaks || '[]'); } catch { /* keep empty */ }
  if (!peaks.length) for (let i = 0, seed = 13; i < 110; i++) { seed = (seed * 9301 + 49297) % 233280; peaks.push(0.25 + 0.75 * (seed / 233280)); }
  const p: Player = { el, audio, cv, peaks };
  players.push(p);
  const fmt = (s: number) => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const playLabel = btn.getAttribute('aria-label') || '';
  btn.addEventListener('click', () => {
    if (audio.paused) { stopAll(p); $$<HTMLVideoElement>('video').forEach((v) => v.pause()); audio.play(); }
    else audio.pause();
  });
  const loop = () => { draw(p); if (!audio.paused) requestAnimationFrame(loop); };
  audio.addEventListener('play', () => { el.classList.add('playing'); btn.innerHTML = ICON_PAUSE; btn.setAttribute('aria-label', 'Pause'); loop(); });
  const stopped = () => { el.classList.remove('playing'); btn.innerHTML = ICON_PLAY; btn.setAttribute('aria-label', playLabel); draw(p); };
  audio.addEventListener('pause', stopped);
  audio.addEventListener('ended', stopped);
  audio.addEventListener('timeupdate', () => { tm.textContent = audio.currentTime > 0 ? fmt(audio.currentTime) + ' / ' + total : total; });
  el.addEventListener('click', (e) => { if ((e.target as Element).closest('.pp, canvas')) return; btn.click(); });
  cv.addEventListener('click', (e) => {
    const r = cv.getBoundingClientRect(), f = (e.clientX - r.left) / r.width;
    const seek = () => { audio.currentTime = f * audio.duration; draw(p); };
    if (isFinite(audio.duration)) seek(); else { audio.addEventListener('loadedmetadata', seek, { once: true }); audio.load(); }
    if (audio.paused) btn.click();
  });
});
function stopAll(except?: Player) { players.forEach((p) => { if (p !== except && !p.audio.paused) p.audio.pause(); }); }
function stopMedia() { stopAll(); $$<HTMLVideoElement>('video').forEach((v) => v.pause()); }
function draw(p: Player) {
  const c = p.cv, d = devicePixelRatio || 1, w = c.clientWidth * d, h = c.clientHeight * d;
  if (!w) return;
  if (c.width !== w) c.width = w;
  if (c.height !== h) c.height = h;
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, w, h);
  const n = p.peaks.length, gap = w / n, bw = Math.max(2 * d, gap * 0.55);
  const prog = p.audio.duration && isFinite(p.audio.duration) ? p.audio.currentTime / p.audio.duration : 0;
  for (let i = 0; i < n; i++) {
    const bh = Math.max(2 * d, p.peaks[i] * h);
    g.fillStyle = i / n < prog ? '#E4553A' : '#C3BBAC';
    g.fillRect(i * gap, (h - bh) / 2, bw, bh);
  }
}

/* ---------- mobile booking bar ---------- */
const mbar = $('#mbar');
function mbarCheck() {
  if (!mbar) return;
  const top = $('.hero, .svc-hero');
  let on = !!top && top.getBoundingClientRect().bottom < 60;
  if (isHome) {
    const c = $('#contact')?.getBoundingClientRect();
    if (c && c.top < innerHeight * 0.85 && c.bottom > 0) on = false;
  }
  if (links.classList.contains('open')) on = false;
  mbar.classList.toggle('show', on);
}

/* ---------- wall parallax ---------- */
const walls = $$('.wall');
function para() {
  if (reduce) return;
  const vh = innerHeight;
  walls.forEach((w) => {
    const r = w.getBoundingClientRect();
    if (!r.height || r.bottom < 0 || r.top > vh) return;
    const py = Math.max(-100, Math.min(100, -0.12 * (r.top + r.height / 2 - vh / 2)));
    w.style.setProperty('--py', py.toFixed(1) + 'px');
  });
}

/* ---------- cursor bubble (mouse only) ---------- */
const cur = $('#cur')!, curLabel = cur.firstElementChild as HTMLElement;
let curT: HTMLElement | null = null;
const curText = (t: HTMLElement) => (t.classList.contains('demo') && t.classList.contains('playing') ? 'Pause' : t.dataset.cursor || '');
if (!reduce && matchMedia('(pointer:fine)').matches) {
  doc.classList.add('cur-on');
  let mx = 0, my = 0, cx = 0, cy = 0, craf = 0, first = true;
  const follow = () => {
    cx += (mx - cx) * 0.35; cy += (my - cy) * 0.35;
    cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    craf = Math.abs(mx - cx) + Math.abs(my - cy) > 0.3 ? requestAnimationFrame(follow) : 0;
  };
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    if (first) { cx = mx; cy = my; first = false; }
    if (!craf) craf = requestAnimationFrame(follow);
    const tg = e.target as Element;
    let t = tg.closest?.<HTMLElement>('[data-cursor]') ?? null;
    if (t && tg.closest('canvas, .pp, video[controls]')) t = null;
    curT = t;
    if (t) { curLabel.textContent = curText(t); cur.classList.add('on'); } else cur.classList.remove('on');
  }, { passive: true });
  document.addEventListener('mouseleave', () => cur.classList.remove('on'));
  document.addEventListener('click', () => setTimeout(() => { if (curT) curLabel.textContent = curText(curT); }, 30));
}

/* ---------- video cards: click anywhere on the picture ---------- */
$$('.card .media').forEach((m) => {
  const v = m.querySelector('video'), b = m.querySelector<HTMLButtonElement>('button.play');
  if (!v || !b) return;
  m.addEventListener('click', (e) => { if (v.controls || e.target === b) return; b.click(); });
  v.addEventListener('play', () => { m.removeAttribute('data-cursor'); cur.classList.remove('on'); });
});

/* ---------- back to top ---------- */
$('#totop')?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

/* ---------- reveal: visible at rest, nudged on scroll ---------- */
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.sh, .vids .card, .steps li, .demo, .offer, .refs li, .gal figure').forEach((el) => {
    el.classList.add('rv');
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); io.observe(el); }
  });
}

/* ---------- scroll & resize ---------- */
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { ticking = false; para(); mbarCheck(); });
}, { passive: true });
addEventListener('resize', () => { players.forEach(draw); para(); mbarCheck(); });

players.forEach(draw);
document.fonts?.ready.then(() => players.forEach(draw));
para();
mbarCheck();
