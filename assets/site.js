/* ==========================================================================
   art. — site script (no build step, no dependencies)
   1 setup · 2 helpers · 3 images · 4 chrome (header, menu, footer)
   5 pages (index, projects, project, studio, contact, privacy)
   6 router · 7 motion · 8 lightbox
   Content lives in data/content.js; Thai strings in data/th.js.
   Brand rules: Master Brand Guidelines, Edition 04 (light ground).
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. setup ---------- */
  var D = window.SITE, IM = window.SITE_IMAGES || {}, TH = window.SITE_TH || {}, PV = window.SITE_PRIVACY || { items: [] };
  var doc = document, root = doc.documentElement;
  root.classList.add('js');
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* visitor counting (Google Analytics 4). Paste the Measurement ID here, e.g. 'G-XXXXXXXXXX'. Empty = nothing is loaded or sent. */
  var GA_IDS = ['AW-18600332071'];   /* Google Ads tag. Add the Analytics ID ('G-XXXXXXXXXX') here too once it exists. */
  function track(n, p) { if (window.gtag) { try { window.gtag('event', n, p || {}); } catch (e) {} } }
  if (GA_IDS.length) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    GA_IDS.forEach(function (id) { window.gtag('config', id, { send_page_view: false }); });
    var gs = document.createElement('script'); gs.async = true; gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_IDS[0]; document.head.appendChild(gs);
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null; if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/lin\.ee|line\.me/.test(h)) track('line_click', { page_path: location.pathname });
    else if (/^mailto:/.test(h)) track('email_click', { page_path: location.pathname });
    else if (/m\.me\/|messenger\.com/.test(h)) track('messenger_click', { page_path: location.pathname });
    else if (/instagram\.com|ig\.me/.test(h)) track('instagram_click', { page_path: location.pathname });
    else if (/facebook\.com/.test(h)) track('facebook_click', { page_path: location.pathname });
    else if (/wa\.me|whatsapp/.test(h)) track('whatsapp_click', { page_path: location.pathname });
    else if (/^tel:/.test(h)) track('phone_click', { page_path: location.pathname });
    if (a.dataset.track) track(a.dataset.track, { page_path: location.pathname });
    if (a.dataset.q) track('quick_message', { message: a.dataset.q, page_path: location.pathname });
  });
  /* desktop: line.me/R/oaMessage only works on phones (on a computer it lands on LINE's homepage).
     Show a QR of the same link instead: scan with the phone and the message is typed in LINE, ready to send. */
  var DESK = matchMedia('(hover:hover) and (pointer:fine)').matches && !/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  function qrLib(cb) {
    if (window.qrcode) return cb();
    var s = document.createElement('script'); s.src = '/assets/qr.js'; s.onload = cb; document.head.appendChild(s);
  }
  function lineQR(url) {
    var th = (document.documentElement.lang || '').indexOf('th') === 0;
    var msg = ''; try { msg = decodeURIComponent(url.split('/?')[1] || ''); } catch (er) {}
    var d = document.getElementById('lqr');
    if (!d) {
      d = document.createElement('dialog'); d.id = 'lqr'; d.className = 'lqr';
      d.innerHTML = '<button class="lqr-x" type="button" aria-label="Close">×</button><p class="meta lqr-h"></p><div class="lqr-c"></div><p class="lqr-s"></p><p class="lqr-m"></p><div class="lqr-a"><button class="btn" type="button" data-c></button><a class="btn ghost" target="_blank" rel="noopener" data-p></a></div>';
      document.body.appendChild(d);
      d.querySelector('.lqr-x').addEventListener('click', function () { d.close(); });
      d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    }
    d.querySelector('.lqr-h').textContent = th ? 'ส่งข้อความทาง LINE' : 'Message us on LINE';
    d.querySelector('.lqr-s').textContent = th ? 'สแกนด้วยกล้องมือถือ LINE จะเปิดพร้อมข้อความนี้ กดส่งได้เลย' : 'Scan with your phone camera. LINE opens with this message typed in, ready to send.';
    d.querySelector('.lqr-m').textContent = msg;
    var cb = d.querySelector('[data-c]'); cb.textContent = th ? 'คัดลอกข้อความ' : 'Copy message';
    cb.onclick = function () { try { navigator.clipboard.writeText(msg); cb.textContent = th ? 'คัดลอกแล้ว' : 'Copied'; } catch (er) {} };
    var pc = d.querySelector('[data-p]'); pc.textContent = th ? 'ใช้ LINE บนคอม: เพิ่มเพื่อน' : 'LINE on this computer: add us'; pc.href = (D && D.config && D.config.lineUrl) || 'https://line.me/R/ti/p/' + (url.match(/oaMessage\/([^/]+)/) || [, ''])[1];
    var box = d.querySelector('.lqr-c'); box.innerHTML = '';
    qrLib(function () { var q = qrcode(0, 'L'); q.addData(url); q.make(); box.innerHTML = q.createSvgTag({ cellSize: 5, margin: 2, scalable: true }); });
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }
  document.addEventListener('click', function (e) {
    if (!DESK || e.defaultPrevented) return;
    var a = e.target && e.target.closest ? e.target.closest('a') : null; if (!a) return;
    var h = a.href || '';
    if (/line\.me\/R\/oaMessage\//.test(h) && !/[?&]direct=1/.test(location.search)) { e.preventDefault(); lineQR(h); }
  });
  var FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var LANG = 'en';
  try { LANG = localStorage.getItem('artdot-lang') === 'th' ? 'th' : 'en'; } catch (e) {}
  /* ad links carry ?lang=th (or en): honour it and remember it */
  try { var lq = /[?&]lang=(th|en)\b/.exec(location.search + location.hash); if (lq) { LANG = lq[1]; localStorage.setItem('artdot-lang', LANG); } } catch (e) {}
  var P = D.projects, BY = {};
  P.forEach(function (p, i) { BY[p.id] = p; p.n = i + 1; });
  var C = D.config || {};
  /* ---------- contact: low-effort first message ----------
     A first enquiry to a design studio feels like a commitment. Lower it: say plainly it is free and
     without obligation, say no plan or budget is needed yet, and give a ready-made first line to send. */
  function lineMsg(txt) { return C.line ? 'https://line.me/R/oaMessage/' + encodeURIComponent(C.line) + '/?' + encodeURIComponent(txt) : C.lineUrl; }
  var QUICK = [
    ['Hi, I would like a free consultation about my restaurant or cafe.', 'สวัสดีครับ/ค่ะ สนใจปรึกษาออกแบบร้าน (ปรึกษาฟรี)'],
    ['Roughly how much does interior design cost?', 'อยากทราบค่าออกแบบโดยประมาณ'],
    ['I have a space already. Could you take a look?', 'มีพื้นที่แล้ว อยากให้ช่วยดูก่อน'],
    ['Just exploring for now, no plan or budget yet.', 'ยังไม่มีแบบหรืองบชัด แค่อยากปรึกษาก่อน']
  ];
  function quickLinks(n, home) {
    if (!C.line) return '';
    return '<div class="quick">' + QUICK.slice(0, n || QUICK.length).map(function (q, i) {
      var txt = LANG === 'th' ? q[1] : q[0];
      if (home) txt = txt.replace('ออกแบบร้าน', 'ออกแบบบ้าน').replace('a restaurant design', 'a home design');
      return '<a class="qchip" data-q="' + i + '" href="' + esc(lineMsg(txt)) + '" target="_blank" rel="noopener">' + esc(txt) + '<span aria-hidden="true">↗</span></a>';
    }).join('') + '</div>';
  }
  function socialLinks(cls) {
    var L = [];
    if (C.lineUrl) L.push(['LINE', C.lineUrl]);
    if (C.messenger) L.push(['Messenger', C.messenger]);
    if (C.whatsapp) L.push(['WhatsApp', C.whatsapp]);
    if (C.instagram) L.push(['Instagram', C.instagram]);
    if (C.facebook) L.push(['Facebook', C.facebook]);
    return '<div class="' + (cls || 'social') + '">' + L.map(function (x) { return '<a class="lk" href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + x[0] + '</a>'; }).join('') + '</div>';
  }
  var $ = function (id) { return doc.getElementById(id); };
  var main = $('main'), hd = $('hd'), ft = $('ft'), menu = $('menu'), lb = $('lb'), peek = $('peek');
  var cleanup = [];

  /* ---------- 2. helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function t(s) { return LANG === 'th' && TH[s] ? TH[s] : s; }
  function T(s) { return esc(t(s)); }
  function pf(p, k) { return LANG === 'th' && p.th && p.th[k] ? p.th[k] : (p[k] || ''); }
  function nn(n) { return (n < 10 ? '0' : '') + n; }
  function catOf(p) { return p.cat; }
  function code(p) { return 'ART.' + nn(p.n); }                       /* project code, e.g. ART.01 */
  var STATUS = { built: 'Built', design: 'Design' };
  var CATS = [['all', 'All'], ['restaurant', 'Restaurants'], ['bar', 'Bars & Music'], ['cafe', 'Cafés'], ['residence', 'Residences']];
  function href(p) { return '#/work/' + p.id; }
  /* Real URLs on the web (/projects/tankyu/), hash URLs when opened as a local file (#/work/tankyu).
     Templates write hash links; fixLinks() rewrites them when the page was built with <base href="/">. */
  var PATH = location.protocol !== 'file:' && !!doc.querySelector('base[href="/"]');
  function toPath(h) { var q = ''; var qi = h.indexOf('?'); if (qi > -1) { q = h.slice(qi); h = h.slice(0, qi); } var a = h.replace(/^#\/?/, '').split('/').filter(Boolean); if (!a.length) return '/'; if (a[0] === 'work') a[0] = 'projects'; return '/' + a.join('/') + '/' + q; }
  function cur() {
    if (!PATH) return location.hash.replace(/^#\/?/, '').split('?')[0];
    var a = location.pathname.split('/').filter(Boolean); if (a[0] === 'projects') a[0] = 'work'; if (a[a.length - 1] === 'index.html') a.pop(); return a.join('/');
  }
  function fixLinks(el) {
    if (!PATH) return;
    el.querySelectorAll('a[href^="#/"]').forEach(function (a) { var h = a.getAttribute('href'); a.dataset.r = h; a.setAttribute('href', toPath(h)); });
  }
  function go(label) { return '<span class="go meta">' + T(label) + '<i></i></span>'; }
  /* header bar pattern: section number left, section name right, hairline below */
  function bar(num, name, right) { return '<div class="bar meta"><span>' + T(name) + '</span>' + (right || '') + '</div>'; }

  /* Master artwork from 01_Logos (single outlined paths). Never redraw. */
  var DOTS = '<path d="M6,10a4,4 0 1,0 8,0a4,4 0 1,0 -8,0Z"/><path d="M46,10a4,4 0 1,0 8,0a4,4 0 1,0 -8,0Z"/><path d="M46,30a4,4 0 1,0 8,0a4,4 0 1,0 -8,0Z"/><path d="M46,50a4,4 0 1,0 8,0a4,4 0 1,0 -8,0Z"/><path d="M66,30a4,4 0 1,0 8,0a4,4 0 1,0 -8,0Z"/><path d="M106,10a4,4 0 1,0 8,0a4,4 0 1,0 -8,0Z"/><path d="M86,30a4,4 0 1,0 8,0a4,4 0 1,0 -8,0Z"/><path d="M106,30a4,4 0 1,0 8,0a4,4 0 1,0 -8,0Z"/><path d="M86,50a4,4 0 1,0 8,0a4,4 0 1,0 -8,0Z"/>';
  var WORD = '<path fill-rule="evenodd" d="M46 46H54V94H46V87.889C41.754 91.689 36.147 94 30 94C16.745 94 6 83.255 6 70C6 56.745 16.745 46 30 46C36.147 46 41.754 48.311 46 52.111ZM46 70C46 61.163 38.837 54 30 54C21.163 54 14 61.163 14 70C14 78.837 21.163 86 30 86C38.837 86 46 78.837 46 70ZM106 20H114V46H125V54H114V94H106V54H95V46H106ZM66 46H74V52.111C78.246 48.311 83.853 46 90 46V54C81.163 54 74 61.163 74 70V94H66ZM139 90C139 92.209 137.209 94 135 94C132.791 94 131 92.209 131 90C131 87.791 132.791 86 135 86C137.209 86 139 87.791 139 90Z"/>';
  /* art_lockup-horizontal: Braille mark · hairline · wordmark, aligned on the optical horizon */
  var LOCKUP = '<svg class="lockup" xmlns="http://www.w3.org/2000/svg" viewBox="-154 20 289 74" role="img" aria-label="art."><g transform="translate(-160,40)">' + DOTS + '</g><rect x="-22.5" y="20" width="1" height="74"/><g transform="translate(-4,0)">' + WORD + '</g></svg>';
  function braille(cls, hidden) {
    return '<svg class="braille' + (cls ? ' ' + cls : '') + '" xmlns="http://www.w3.org/2000/svg" viewBox="6 6 108 48"' + (hidden ? ' aria-hidden="true"' : ' role="img" aria-label="' + T('The word art, written in Braille') + '"') + '>' + DOTS + '</svg>';
  }

  /* ---------- 3. images ---------- */
  function dim(key) { return IM[key] || [1600, 900]; }
  function ar(key) { var d = dim(key); return d[0] + '/' + d[1]; }
  /* graded files from tools/build_images.py: img/w/<key>-<w>.webp, never wider than the original */
  var STEPS = [800, 1200, 1800, 2400];
  function srcset(key) {
    var w = dim(key)[0];
    return STEPS.filter(function (s) { return s < w; }).concat([w]).map(function (s) { return 'img/w/' + key + '-' + s + '.webp ' + s + 'w'; }).join(', ');
  }
  function info(p, key) { return (p && p.images && p.images[key]) || {}; }
  function pic(key, o) {
    o = o || {};
    var d = dim(key), sizes = o.sizes || '100vw';
    return '<picture><source type="image/webp" srcset="' + srcset(key) + '" sizes="' + sizes + '">' +
      '<img src="img/t/' + key + (IM[key] && IM[key][2] ? '.png' : '.jpg') + '" width="' + d[0] + '" height="' + d[1] + '" alt="' + esc(o.alt || '') + '"' +
      (o.eager ? ' fetchpriority="high" decoding="sync"' : ' loading="lazy" decoding="async"') +
      (o.pos ? ' style="object-position:' + esc(o.pos) + '"' : '') + '></picture>';
  }
  function alt(p, key) { var c = info(p, key).cap; return p.name + (c ? ', ' + c : '') + (p.imagery === 'render' ? ' (visualisation)' : ''); }
  function ph(p, key, o) {
    o = o || {};
    return '<span class="ph ' + (o.cls || 'rvi') + '" style="--ar:' + ar(key) + (o.ratio ? ';aspect-ratio:' + o.ratio : o.natural ? ';aspect-ratio:' + ar(key) : '') + '">' +
      pic(key, { sizes: o.sizes, eager: o.eager, alt: o.alt != null ? o.alt : alt(p, key), pos: o.pos || info(p, key).pos }) + '</span>';
  }

  /* art. signature: a frosted-glass plate over the left of a lead image, carrying the project credit */
  function frost(p, o) {
    o = o || {};
    var meta = [pf(p, 'type'), p.place ? t(p.place) : '', p.year || code(p)].filter(Boolean).join(' · ');
    return '<div class="frost" aria-hidden="true">' + (o.kicker ? '<p class="fr-k">' + esc(o.kicker) + '</p>' : '') + '<p class="fr-n">' + esc(p.name) + '</p><p class="fr-m">' + esc(meta) + '</p></div>';
  }

  /* ---------- 4. chrome ---------- */
  var NAV = [['#/', 'Index'], ['#/work', 'Projects'], ['#/restaurant-design?est=1', 'Budget estimate'], ['#/studio', 'Studio'], ['#/contact', 'Contact']];
  function langBtn() {
    return '<button class="lang meta" type="button" data-lang aria-label="' + (LANG === 'th' ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย') + '"><span class="' + (LANG === 'en' ? 'on' : '') + '">EN</span><span aria-hidden="true">/</span><span class="' + (LANG === 'th' ? 'on' : '') + '">TH</span></button>';
  }
  function renderChrome() {
    hd.innerHTML = '<div class="wrap hd-in"><a class="logo" href="#/" aria-label="art. ' + T('Index') + '">' + LOCKUP + '</a>' +
      '<nav class="nav meta" aria-label="' + T('Primary') + '">' + NAV.map(function (n) { return '<a href="' + n[0] + '">' + T(n[1]) + '</a>'; }).join('') + langBtn() + '</nav>' +
      '<button class="burger meta" type="button" id="burger" aria-expanded="false" aria-controls="menu"><span data-lbl>' + T('Menu') + '</span><i aria-hidden="true"></i></button></div>';
    menu.innerHTML = '<nav aria-label="' + T('Menu') + '"><ol>' + NAV.map(function (n) { return '<li><a href="' + n[0] + '">' + T(n[1]) + '</a></li>'; }).join('') + '</ol></nav>' +
      '<div class="menu-ft meta"><div><a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a><br>' + T('Bangkok') + socialLinks('social') + '</div>' + langBtn() + '</div>';
    ft.innerHTML = '<div class="wrap"><div class="ft-top">' +
      '<div><h2 class="meta" style="text-transform:none">art.</h2><p class="ft-desc">' + T('Interior design for restaurants, cafés and homes. Bangkok.') + '</p></div>' +
      '<div><h2 class="meta">' + T('Enquiries') + '</h2><a class="mail lk" href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a>' +
        (C.phone ? '<p><a class="mail" href="tel:' + esc(C.phone.replace(/[^+\d]/g, '')) + '">' + esc(C.phone) + '</a></p>' : '') +
        (C.line && C.lineUrl ? '<p><a class="mail lk" href="' + esc(C.lineUrl) + '" target="_blank" rel="noopener">' + T('Add us on LINE') + ' →</a></p>' : '') + socialLinks('social meta') + '</div>' +
      '<div><h2 class="meta">' + T('Site') + '</h2><ul>' + NAV.map(function (n) { return '<li><a class="lk" href="' + n[0] + '">' + T(n[1]) + '</a></li>'; }).join('') + '<li><a class="lk" href="#/restaurant-design">' + T('Restaurant design') + '</a></li><li><a class="lk" href="#/home-design">' + T('Home design') + '</a></li></ul></div>' +
      '<div><h2 class="meta">' + T('Studio') + '</h2><ul><li>' + T('Bangkok') + '</li><li><a class="lk" href="#/privacy">' + T('Privacy Notice') + '</a></li></ul></div></div>' +
      '<div class="ft-base meta"><div><span>© ' + new Date().getFullYear() + ' Art Dot Studio</span><a href="#main" data-top>' + T('Back to top') + ' ↑</a></div>' + braille('ft-sign', true) + '</div></div>';
  }
  function setMenu(open) {
    root.classList.toggle('menu-open', open);
    var b = $('burger'); if (!b) return;
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.querySelector('[data-lbl]').textContent = t(open ? 'Close' : 'Menu');
    menu.inert = !open;
    doc.body.style.overflow = open ? 'hidden' : '';
    if (open) { var a = menu.querySelector('a'); if (a) setTimeout(function () { a.focus(); }, 60); }
  }

  /* ---------- 5. pages ---------- */

  /* --- index --- */
  function cardText(p) {
    return '<span class="card-txt"><span class="tag meta"><span><b>' + code(p) + '</b> // ' + esc(pf(p, 'type')) + '</span><span>' + T(STATUS[p.status]) + '</span></span>' +
      '<span class="h2">' + esc(p.name) + '</span></span>';
  }
  function selCard(p, sizes, crop) {
    return '<a class="card rv" href="' + href(p) + '">' + ph(p, p.cover, { sizes: sizes, natural: !crop }) + cardText(p) + '</a>';
  }
  /* project card: black and white until hovered (brand 11.3: only photography carries colour,
     and only one project is in colour per page) */
  function mcard(p, o) {
    o = o || {};
    return '<a class="pcard rv" href="' + href(p) + '">' + ph(p, o.img || p.cover, { ratio: '3/2', cls: 'rvi bw', sizes: o.sizes || '(max-width:820px) 92vw, 30vw' }) +
      '<span class="tag meta"><span><b>' + code(p) + '</b> // ' + esc(pf(p, 'type')) + '</span><span>' + T(STATUS[p.status]) + '</span></span>' +
      '<span class="pc-name">' + esc(p.name) + '</span></a>';
  }
  /* home hero: project images crossfade every 7 s with a slow zoom; random first image on each visit */
  /* slides that have a 6 s camera clip (assets/hero/<id>.mp4, grain baked in) */
  var HV = {};
  function vplay(e) {
    var v = e && e.querySelector('video'); if (!v) return;
    v.addEventListener('playing', function () { e.classList.add('vid-on'); }, { once: true });
    try { v.currentTime = 0; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (x) {}
  }
  var ORIGINS = ['50% 50%', '35% 60%', '65% 40%', '40% 35%', '60% 65%'];
  function heroSlide(k, first) {
    var s = D.home.slides[k], p = BY[s.id];
    var hv = HV[s.id] && !RM && !(navigator.connection && navigator.connection.saveData);
    return '<div class="hero-slide' + (first ? ' on' : '') + (hv ? ' has-vid' : '') + '" data-k="' + k + '" style="--origin:' + ORIGINS[k % ORIGINS.length] + '">' +
      pic(s.img, { sizes: '100vw', eager: true, alt: alt(p, s.img), pos: s.pos || info(p, s.img).pos }) +
      (hv ? '<video class="hero-vid" muted playsinline preload="' + (first ? 'auto' : 'metadata') + '" src="assets/hero/' + s.id + '.mp4" aria-hidden="true" tabindex="-1" style="object-position:' + esc(s.pos || info(p, s.img).pos || '50% 50%') + '"></video>' : '') + '</div>';
  }
  /* statement on the dark band: words come into focus as it scrolls through the screen */
  function wordReveal() {
    var q = main.querySelector('[data-words]'); if (!q || RM) return;
    var txt = q.textContent, parts = [];
    try { if (window.Intl && Intl.Segmenter) { var sg = new Intl.Segmenter(LANG, { granularity: 'word' }); Array.prototype.forEach.call(sg.segment(txt), function (x) { parts.push([x.segment, !!x.isWordLike]); }); } } catch (e) { parts = []; }
    if (!parts.length) txt.split(/(\s+)/).forEach(function (x) { if (x) parts.push([x, !/^\s+$/.test(x)]); });
    q.setAttribute('aria-label', txt);
    q.innerHTML = parts.map(function (x) { return x[1] ? '<span class="w" aria-hidden="true">' + esc(x[0]) + '</span>' : esc(x[0]); }).join('');
    var ws = q.querySelectorAll('.w'), N = ws.length, raf = 0;
    function upd() {
      raf = 0; var r = q.getBoundingClientRect(), p = (innerHeight * 0.88 - r.top) / (innerHeight * 0.5 + r.height * 0.3);
      p = Math.max(0, Math.min(1, p));
      for (var k = 0; k < N; k++) { var v = Math.max(0, Math.min(1, p * (N + 3) - k)); ws[k].style.opacity = (0.14 + 0.86 * v).toFixed(2); }
    }
    function on() { if (!raf) raf = requestAnimationFrame(upd); }
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); upd();
    cleanup.push(function () { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); });
  }
  /* generative braille field behind the dark band: dots drift through a slow flow field, scroll moves it, the cursor lifts nearby dots */
  function dotField() {
    var band = main.querySelector('.quiet.dark'); if (!band || !window.HTMLCanvasElement) return;
    var cv = doc.createElement('canvas'); cv.className = 'dotfield'; cv.setAttribute('aria-hidden', 'true');
    band.insertBefore(cv, band.firstChild);
    var cx = cv.getContext('2d'); if (!cx) return;
    var W = 0, H = 0, G = 22, R = 1.15, dpr = Math.min(1.5, window.devicePixelRatio || 1), mx = -1e4, my = -1e4, raf = 0, last = 0, live = false, t0 = performance.now();
    var seed = Math.random() * 1000;
    function size() { var r = band.getBoundingClientRect(); W = r.width; H = r.height; G = W < 700 ? 26 : 22; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function field(x, y, t) {   /* cheap smooth noise: layered sines */
      return Math.sin(x * .011 + t * .23 + seed) * Math.cos(y * .013 - t * .17) + .55 * Math.sin((x + y) * .007 + t * .31 + seed * .5) + .35 * Math.cos(x * .021 - y * .019 + t * .11);
    }
    function draw(now) {
      var t = (now - t0) / 1000, sy = (band.getBoundingClientRect().top) * .15;
      cx.clearRect(0, 0, W, H); cx.fillStyle = '#f8f9fa';
      for (var y = G / 2; y < H; y += G) for (var x = G / 2; x < W; x += G) {
        var f = field(x, y + sy, t), a = Math.max(0, f - .2) * .22;
        var dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy; if (d2 < 22000) a += (1 - d2 / 22000) * .22;
        if (a < .02) continue;
        cx.globalAlpha = Math.min(.42, a); cx.beginPath(); cx.arc(x + Math.sin(f * 2) * 2, y + Math.cos(f * 2) * 2, R, 0, 6.2832); cx.fill();
      }
      cx.globalAlpha = 1;
    }
    function loop(now) { raf = 0; if (!live) return; if (now - last > 33) { last = now; draw(now); } raf = requestAnimationFrame(loop); }
    function start() { if (!raf && !RM) raf = requestAnimationFrame(loop); }
    function mm(e) { var r = band.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }
    function ml() { mx = my = -1e4; }
    size(); draw(performance.now());
    var ob = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { live = es[0].isIntersecting; if (live) start(); }, { threshold: 0 }) : null;
    if (ob) ob.observe(band); else { live = true; start(); }
    function rs() { size(); draw(performance.now()); }
    addEventListener('resize', rs); band.addEventListener('pointermove', mm); band.addEventListener('pointerleave', ml);
    cleanup.push(function () { live = false; cancelAnimationFrame(raf); if (ob) ob.disconnect(); removeEventListener('resize', rs); band.removeEventListener('pointermove', mm); band.removeEventListener('pointerleave', ml); });
  }
  function initHome() {
    wordReveal(); dotField();
    var fr = main.querySelector('[data-hero]'); if (!fr) return;
    var S = D.home.slides, n = S.length, i = +fr.dataset.start, MS = 7000, timer = 0, paused = false;  /* reduced motion: still crossfades, zoom is off in CSS */
    var box = fr.querySelector('.hero-slides'), btn = fr.querySelector('[data-hpause]'), barEl = fr.querySelector('.hero-bar');
    function slide(k) { var e = box.querySelector('[data-k="' + k + '"]'); if (!e) { box.insertAdjacentHTML('beforeend', heroSlide(k)); e = box.lastElementChild; } return e; }
    function label(k) {
      var p = BY[S[k].id], h = href(p);
      fr.querySelectorAll('.hero-link,.hero-tag').forEach(function (a) { if (PATH) { a.dataset.r = h; a.setAttribute('href', toPath(h)); } else a.setAttribute('href', h); });
      fr.querySelector('.hero-link').setAttribute('aria-label', t('View project') + ': ' + p.name);
      fr.querySelector('[data-hcode]').textContent = code(p); fr.querySelector('[data-hname]').textContent = p.name;
      fr.querySelector('[data-hn]').textContent = nn(k + 1) + ' / ' + nn(n);
    }
    function runBar() { barEl.classList.remove('run'); void barEl.offsetWidth; if (!paused) barEl.classList.add('run'); }
    function schedule() { clearTimeout(timer); if (!paused && n > 1) timer = setTimeout(function () { show(i + 1); }, MS); }
    function show(k) {
      var old = box.querySelector('[data-k="' + i + '"]'); i = (k + n) % n;
      var e = slide(i), img = e.querySelector('img');
      var go = function () {
        if (old && old !== e) { old.classList.remove('on'); old.classList.add('out'); setTimeout(function () { if (old.parentNode && !old.classList.contains('on')) old.remove(); }, 1800); }
        e.classList.remove('out'); e.classList.add('on'); label(i); runBar(); schedule(); if (!paused) vplay(e);
        slide((i + 1) % n);   /* load the next image while this one shows */
      };
      if (img.complete) go(); else { img.addEventListener('load', go, { once: true }); img.addEventListener('error', go, { once: true }); }
    }
    function setPaused(v) {
      paused = v; fr.classList.toggle('paused', v); btn.textContent = t(v ? 'Play' : 'Pause'); btn.setAttribute('aria-pressed', String(v));
      var cv = box.querySelector('.hero-slide.on video');
      if (v) { clearTimeout(timer); barEl.classList.remove('run'); if (cv) cv.pause(); } else { runBar(); schedule(); if (cv) { var pp = cv.play(); if (pp && pp.catch) pp.catch(function () {}); } }
    }
    btn.addEventListener('click', function () { setPaused(!paused); });
    function vis() { if (doc.hidden) clearTimeout(timer); else schedule(); }
    doc.addEventListener('visibilitychange', vis);
    setPaused(paused); if (n > 1) slide((i + 1) % n);
    vplay(box.querySelector('.hero-slide.on'));
    cleanup.push(function () { clearTimeout(timer); doc.removeEventListener('visibilitychange', vis); });
  }
  /* editorial card for the home sequence: image first, one quiet line under it */
  var ED = [['1 / span 7', '4/3', 0], ['9 / span 4', '4/5', 1], ['4 / span 7', '16/9', 0], ['1 / span 4', '4/5', 1], ['6 / span 7', '3/2', 0], ['2 / span 6', '16/10', 0]];
  function ecard(p, k) {
    var e = ED[k % ED.length];
    return '<a class="ecard rv' + (e[2] ? ' low' : '') + '" style="grid-column:' + e[0] + '" href="' + href(p) + '">' +
      ph(p, p.cover, { ratio: e[1], cls: 'rvi bw', sizes: '(max-width:820px) 92vw, 50vw' }) +
      '<span class="ec-line"><span class="ec-name">' + esc(p.name) + '</span><span class="meta">' + code(p) + '</span></span></a>';
  }
  var HFAQ = [
    ['Is the consultation really free?', 'ปรึกษาฟรีจริงไหม', 'Yes. We listen to your idea and see whether we are a good fit. No fee, and no need to decide on the spot.', 'จริง เราฟังไอเดียของคุณและดูว่าเหมาะกันไหม ไม่มีค่าใช้จ่าย และไม่ต้องตัดสินใจทันที'],
    ['Is my place too small?', 'ร้านเล็กหรือบ้านเล็ก รับไหม', 'No. We take kiosks and small cafés as seriously as full restaurants and houses.', 'รับ เราให้ความสำคัญกับคีออสก์ คาเฟ่เล็ก และบ้านขนาดเล็ก เท่ากับงานใหญ่'],
    ['I do not know my budget yet.', 'ยังไม่รู้งบ เริ่มยังไง', 'Try the budget estimate for a first range, then we refine it with you from the size, the site and the level of finish.', 'ลองใช้ตัวประเมินงบดูช่วงคร่าวๆ ก่อน แล้วเราช่วยปรับให้ชัดจากขนาด สภาพพื้นที่ และระดับงาน'],
    ['Do you build as well?', 'รับก่อสร้างด้วยไหม', 'We are a design studio. For construction we help you compare quotes from contractors, so you can choose with clear prices.', 'เราเป็นสตูดิโอออกแบบ งานก่อสร้างเราช่วยเทียบใบเสนอราคาผู้รับเหมาให้ คุณเลือกได้จากราคาที่ชัดเจน'],
    ['What should I send first?', 'ต้องเตรียมอะไรมาบ้าง', 'A few photos of the space, its rough size, and your budget if you know it. That is enough to start.', 'รูปพื้นที่ไม่กี่รูป ขนาดคร่าวๆ และงบถ้ามี แค่นี้ก็เริ่มคุยได้']
  ];
  /* the person behind the studio. Photo and name are placeholders until set in data/content.js (config.founderPhoto, config.founderName) */
  function designer() {
    var th = LANG === 'th', ph0 = C.founderPhoto ? '<img src="' + esc(C.founderPhoto) + '" alt="' + esc(C.founderName || 'art.') + '" loading="lazy">' : '<span class="dz-ph" aria-hidden="true"></span>';
    return '<section class="dz wrap"><div class="dz-in rv"><div class="dz-img">' + ph0 + '</div><div class="dz-t">' +
      '<p class="meta">' + (th ? 'คนที่คุณจะได้คุยด้วย' : 'Who you will talk to') + '</p>' +
      '<h2 class="h2">' + esc(C.founderName ? C.founderName + (th ? ' · นักออกแบบผู้ก่อตั้ง art.' : ' · founding designer of art.') : (th ? 'นักออกแบบผู้ก่อตั้ง art.' : 'The founding designer of art.')) + '</h2>' +
      '<p class="dz-q">' + esc(th ? '“ร้านที่ดีต้องสวย ขายได้ และอยู่ในงบที่เจ้าของสบายใจ”' : '“A good place should look beautiful, work hard, and stay within a budget its owner is comfortable with.”') + '</p>' +
      '<p class="body muted">' + esc(th ? 'ทุกข้อความใน LINE ผมตอบเอง และดูแลงานของคุณเองตั้งแต่คุยครั้งแรกจนส่งมอบ ไม่ผ่านเซลส์ คุยกันตรงๆ แบบไม่มีข้อผูกมัด' : 'I answer every LINE message myself and look after your project from the first chat to handover. No sales team, no obligation, just a straight conversation.') + '</p>' +
      lineCta() + '</div></div></section>';
  }
  function home() {
    var H = D.home, S = H.slides, start = Math.floor(Math.random() * Math.min(6, S.length)), s0 = S[start], L = BY[s0.id];
    return '<section class="hero3" data-hero data-start="' + start + '">' +
        '<div class="hero-frame hero3-frame"><div class="hero-slides">' + heroSlide(start, true) + '</div>' +
        '<a class="hero-link" href="' + href(L) + '" aria-label="' + T('View project') + ': ' + esc(L.name) + '"></a>' +
        '<div class="hero3-in"><h1 class="display hero3-h hero3-h2 focus-in">' + T('Restaurants, cafés and homes, designed to your budget.') + '</h1>' +
        '<div class="hero3-th"><p>' + T('Interior design studio in Bangkok. Free consultation, reply within one working day.') + '</p><div class="hero3-cta">' + lineCta() + '<a class="btn ghost" href="#/restaurant-design?est=1">' + T('Estimate your budget') + '</a></div></div></div>' +
        '<div class="hero3-foot meta"><a class="hero-tag" href="' + href(L) + '"><span data-hcode>' + code(L) + '</span>&nbsp;&nbsp;<span data-hname>' + esc(L.name) + '</span></a>' +
        '<span class="hero3-cue" aria-hidden="true">' + braille('', true) + '<span>' + T('Scroll') + '</span></span>' +
        '<span class="hero-ctrl"><span data-hn>' + nn(start + 1) + ' / ' + nn(S.length) + '</span><button type="button" data-hpause aria-pressed="false">' + T('Pause') + '</button></span></div>' +
        '<span class="hero-bar" aria-hidden="true"></span></div></section>' +
      '<section class="sel2 wrap"><div class="ed grid">' + H.selected.map(function (id, k) { return ecard(BY[id], k); }).join('') + '</div>' +
        '<a class="lk sel2-all meta" href="#/work">' + T('All projects') + ' (' + P.length + ') →</a></section>' +
      '<section class="quiet dark wrap"><p class="h2" data-words>' + T('art. designs restaurants, cafés and homes in Bangkok. Beautiful, easy to use, and within your budget.') + '</p>' +
        '<a class="lk meta rv" href="#/studio">' + T('The studio') + ' →</a></section>' +
      '<section class="doors wrap"><a class="door rv" href="#/restaurant-design"><span class="meta">' + T('Restaurants, bars, cafés') + '</span><span class="h2">' + T('Restaurant design') + '</span><span class="go meta">' + T('Learn more') + ' →</span></a>' +
      '<a class="door rv" href="#/home-design"><span class="meta">' + T('Private homes') + '</span><span class="h2">' + T('Home design') + '</span><span class="go meta">' + T('Learn more') + ' →</span></a></section>' +
      '<section class="prac wrap">' + bar('01', LANG === 'th' ? 'คุมงบ 3 ขั้น' : 'Budget control in three steps') + rows(LBUDGET.map(function (r) { return LANG === 'th' ? [r[1], r[3]] : [r[0], r[2]]; })) + '</section>' +
      designer() +
      '<section class="faq wrap">' + bar('02', 'Questions', '') + '<div class="faq-l">' + HFAQ.map(function (q) { var a = LANG === 'th' ? [q[1], q[3]] : [q[0], q[2]]; return '<details class="rv"><summary class="h3">' + esc(a[0]) + '</summary><p class="body muted">' + esc(a[1]) + '</p></details>'; }).join('') + '</div></section>' +
      invite();
  }
  function lineCta(txt, label, cls) {
    var th = LANG === 'th';
    if (!C.line) return '<a class="btn' + (cls ? ' ' + cls : '') + '" href="#/contact">' + T('Start a project') + '<span aria-hidden="true">→</span></a>';
    return '<a class="btn' + (cls ? ' ' + cls : '') + '" href="' + esc(lineMsg(txt || (th ? 'สวัสดีครับ/ค่ะ สนใจปรึกษาออกแบบ (ปรึกษาฟรี)' : 'Hello, I would like a free design consultation.'))) + '" target="_blank" rel="noopener" data-track="cta_line">' + (label || (th ? 'ทัก LINE ปรึกษาฟรี' : 'Free consultation on LINE')) + '<span aria-hidden="true">→</span></a>';
  }
  function invite(num, line) {
    return '<section class="invite band"><div class="wrap">' + bar(num || '—', 'Contact', '<span class="muted">' + T('Bangkok') + '</span>') +
      '<div class="invite-in"><h2 class="display rv">' + T(line || 'Have a space in mind?') + '</h2>' +
      '<div class="rv inv-acts">' + lineCta() + '<a class="btn ghost" href="#/contact">' + T('Fill in a short form') + '</a><a class="mail lk" href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a></div></div></div></section>';
  }
  /* --- projects index --- */
  var wk = { f: 'all', v: 'grid' };
  try { var sv = JSON.parse(sessionStorage.getItem('artdot-work') || 'null'); if (sv) wk = sv; } catch (e) {}
  function work() {
    var counts = {}; P.forEach(function (p) { var c = catOf(p); counts[c] = (counts[c] || 0) + 1; }); counts.all = P.length;
    return '<section class="top"><div class="wrap">' + bar('—', 'Projects', '<span class="muted">' + nn(P.length) + '</span>') + '<h1 class="display wk-title">' + T('Projects') + '</h1></div>' +
      '<div class="wk-bar"><div class="wrap"><div class="filters" role="group" aria-label="' + T('Filter projects') + '">' + CATS.filter(function (c) { return counts[c[0]]; }).map(function (c) {
        return '<button type="button" class="meta" data-f="' + c[0] + '" aria-pressed="' + (wk.f === c[0]) + '">' + T(c[1]) + '<sup>' + counts[c[0]] + '</sup></button>';
      }).join('') + '</div><div class="views" role="group" aria-label="' + T('View') + '"><button type="button" class="meta" data-v="grid" aria-pressed="' + (wk.v === 'grid') + '">' + T('Images') + '</button><button type="button" class="meta" data-v="list" aria-pressed="' + (wk.v === 'list') + '">' + T('List') + '</button></div></div></div>' +
      '<div class="wrap" id="wkOut" aria-live="polite">' + workList() + '</div></section>' + invite('—');
  }
  function workList() {
    var list = P.filter(function (p) { return wk.f === 'all' || catOf(p) === wk.f; });
    if (!list.length) return '<p class="empty">' + T('No projects in this category yet.') + '</p>';
    if (wk.v === 'list') {
      return '<ol class="wk-list">' + list.map(function (p) {
        return '<li><a class="wl-row rv" href="' + href(p) + '" data-peek="' + esc(p.cover) + '"><span class="meta">' + code(p) + '</span><span class="nm">' + esc(p.name) + '</span><span class="meta ty">' + esc(pf(p, 'type')) + '</span><span class="meta st">' + T(STATUS[p.status]) + '</span><span class="meta yr">' + esc(p.year || '') + '</span></a></li>';
      }).join('') + '</ol>';
    }
    return '<div class="pgrid wk-grid">' + list.map(function (p) { return mcard(p, { sizes: '(max-width:820px) 92vw, (max-width:1100px) 46vw, 30vw' }); }).join('') + '</div>';
  }
  function initWork() {
    var out = $('wkOut');
    function set() {
      try { sessionStorage.setItem('artdot-work', JSON.stringify(wk)); } catch (e) {}
      main.querySelectorAll('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.f === wk.f)); });
      main.querySelectorAll('[data-v]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === wk.v)); });
      out.innerHTML = workList(); fixLinks(out); observe();
      var wb = main.querySelector('.wk-bar'), y = wb.getBoundingClientRect().top;
      if (y < 1 || y > innerHeight * 0.6) scrollTo(0, scrollY + out.getBoundingClientRect().top - wb.offsetHeight - (root.classList.contains('hd-shown') ? hd.offsetHeight : 0));
    }
    main.querySelector('.wk-bar').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.f) wk.f = b.dataset.f; if (b.dataset.v) wk.v = b.dataset.v; set();
    });
    if (!FINE) return;
    var px = 0, py = 0, tx = 0, ty = 0, raf = 0, on = false;
    function tick() { px += (tx - px) * 0.16; py += (ty - py) * 0.16; peek.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)'; raf = on ? requestAnimationFrame(tick) : 0; }
    function move(e) {
      var r = e.target.closest && e.target.closest('[data-peek]');
      if (!r) { on = false; peek.classList.remove('on'); return; }
      var w = peek.offsetWidth, h = w * 0.75;
      tx = Math.min(innerWidth - w - 24, e.clientX + 28); ty = Math.max(16, Math.min(innerHeight - h - 16, e.clientY - h / 2));
      if (peek.dataset.k !== r.dataset.peek) { peek.dataset.k = r.dataset.peek; peek.innerHTML = '<span class="ph"><img src="img/t/' + r.dataset.peek + '.jpg" alt=""></span>'; }
      if (!on) { on = true; px = tx; py = ty; peek.classList.add('on'); raf = requestAnimationFrame(tick); }
    }
    out.addEventListener('mousemove', move); out.addEventListener('mouseleave', move);
    cleanup.push(function () { on = false; cancelAnimationFrame(raf); peek.classList.remove('on'); });
  }

  /* --- project --- */
  var gallery = [];
  function fig(p, key, sizes, capOver) {
    var idx = gallery.indexOf(key); if (idx < 0) { gallery.push(key); idx = gallery.length - 1; }
    var cap = capOver || info(p, key).cap || '';
    return '<figure><button class="zoom" type="button" data-lb="' + idx + '" aria-label="' + T('Enlarge image') + ': ' + esc(cap) + '">' + ph(p, key, { sizes: sizes }) + '</button>' +
      '<figcaption class="meta"><b>' + nn(idx + 1) + '</b><span>' + esc(t(cap)) + '</span></figcaption></figure>';
  }
  /* a cut-out piece: no frame, no grain, may overlap the images around it */
  function cut(p, key, cls, sizes, cap, items) {
    var idx = gallery.indexOf(key); if (idx < 0) { gallery.push(key); idx = gallery.length - 1; }
    return '<figure class="cut ' + cls + '"><button class="zoom" type="button" data-lb="' + idx + '" aria-label="' + T('Enlarge image') + ': ' + esc(cap) + '">' +
      ph(p, key, { sizes: sizes, cls: 'rv', alt: p.name + ', ' + cap }) + '</button>' +
      '<figcaption class="meta"><span>' + esc(cap) + '</span>' + (items ? '<ol>' + items + '</ol>' : '') + '</figcaption></figure>';
  }
  var TXT = { matter: 'Matter', light: 'Light', room: 'The room', tension: 'Tension' };
  function textBlock(label, v) { return '<div class="p-text wrap"><span class="meta rv">' + T(label) + '</span><p class="lede rv">' + esc(v) + '</p></div>'; }
  function block(p, b, k) {
    var kind = b.charAt(0), arg = b.slice(2), keys = arg.split(','), flip = k % 2 ? ' flip' : '';
    if (kind === 'T') { var v = pf(p, arg); return v ? textBlock(TXT[arg] || arg, v) : ''; }
    if (keys.some(function (x) { return !IM[x]; })) return '';
    if (kind === 'F') return '<div class="b-F">' + fig(p, keys[0], '100vw') + '</div>';
    if (kind === 'W') return '<div class="b-W wrap">' + fig(p, keys[0], '(max-width:1440px) 90vw, 1280px') + '</div>';
    if (kind === 'L' || kind === 'R') return '<div class="b-' + kind + ' wrap grid">' + fig(p, keys[0], '(max-width:820px) 86vw, 60vw') + '</div>';
    if (kind === 'P') return '<div class="b-P wrap grid">' + fig(p, keys[0], '(max-width:820px) 90vw, 44vw') + fig(p, keys[1], '(max-width:820px) 90vw, 44vw') + '</div>';
    if (kind === 'S') return '<div class="b-S wrap grid' + flip + '">' + fig(p, keys[0], '(max-width:820px) 82vw, 52vw') + fig(p, keys[1], '(max-width:820px) 68vw, 30vw') + '</div>';
    if (kind === 'V') return '<div class="b-V wrap grid">' + fig(p, keys[0], '(max-width:820px) 44vw, 37vw') + fig(p, keys[1], '(max-width:820px) 44vw, 37vw') + '</div>';
    if (kind === '3') return '<div class="b-3 wrap grid">' + keys.map(function (x) { return fig(p, x, '(max-width:820px) 44vw, 29vw'); }).join('') + '</div>';
    if (kind === 'D') { var d = dim(keys[0]); return '<div class="b-D wrap grid' + (d[0] > d[1] ? ' wide' : '') + '">' + fig(p, keys[0], '(max-width:820px) 60vw, 44vw') + '</div>'; }
    return '';
  }
  function project(p) {
    gallery = [];
    var hero = p.hero || p.cover, d = dim(hero), tall = d[0] < d[1], next = P[p.n % P.length];
    gallery.push(hero);
    var facts = [['Type', pf(p, 'type')], ['Status', t(STATUS[p.status])], ['Location', p.place ? t(p.place) : ''], ['Year', p.year, 1], ['Images', t(p.imagery === 'photo' ? 'Photography' : 'Visualisation')]]
      .filter(function (f) { return f[1]; }).map(function (f) { return '<div><dt class="meta">' + T(f[0]) + '</dt><dd' + (f[2] ? ' class="num"' : '') + '>' + esc(f[1]) + '</dd></div>'; }).join('');
    var heroBtn = function (cls, sizes) {
      return '<button class="zoom" type="button" data-lb="0" aria-label="' + T('Enlarge image') + ': ' + esc(info(p, hero).cap || p.name) + '">' + ph(p, hero, { cls: cls, eager: true, sizes: sizes, natural: tall }) + frost(p) + '</button>';
    };
    var top = '<div class="bar meta"><a href="#/work">← ' + T('Projects') + '</a><span class="muted">' + nn(p.n) + ' / ' + nn(P.length) + '</span></div>';
    var head = '<div class="wrap">' + top + '<header class="p-title"><span class="ghost-t" aria-hidden="true">' + esc(p.name) + '</span><div><span class="meta p-code">' + code(p) + ' // ' + esc(pf(p, 'type')) + '</span><h1 class="display">' + esc(p.name) + '</h1></div><p class="lede">' + esc(pf(p, 'line')) + '</p></header></div>' +
      '<div class="p-hero-wrap' + (tall ? ' wrap tall' : '') + '">' + heroBtn('rvi p-hero', tall ? '(max-width:820px) 92vw, 40vw' : '100vw') + '</div>';
    var ten = pf(p, 'tension');
    /* process pieces float inside the story: a sketch and the room taken apart after "The room",
       the material samples laid over the first image after "Matter" */
    var pre = String(p.cover || '').replace(/-[^-]+$/, ''), PR = (window.SITE_PROCESS || {})[pre] || {};
    var sk = pre + '-sketch', ax = pre + '-el', mt = pre + '-mat';
    var list = (p.story || []).filter(function (b) { return b !== 'T:tension'; });
    var iRoom = list.indexOf('T:room'), iM = list.indexOf('T:matter'), iMat = -1;
    if (iRoom < 0) iRoom = 0;
    for (var j = Math.max(iM, iRoom + 1); j < list.length; j++) if (list[j].charAt(0) !== 'T') { iMat = j; break; }
    var SQ = [[pre + '-axo-1', 'Structure'], [pre + '-axo-2', 'Shell'], [pre + '-axo-3', 'Fit-out'], [pre + '-axo-4', 'Furnished']].filter(function (x) { return IM[x[0]]; });
    var SQT = 'Axonometric, built up';
    if (SQ.length < 2) { SQ = [[pre + '-dwg-1', 'Section'], [pre + '-dwg-2', 'Lighting plan'], [pre + '-dwg-3', 'Bar detail']].filter(function (x) { return IM[x[0]]; }); SQT = 'Working drawings'; }
    var seq = SQ.length > 1 ? '<figure class="cut x-sk x-seq" data-seq>' + '<div class="seq-stack">' +
        SQ.map(function (x, i) { return '<span class="seq-f' + (i === 0 ? ' on' : '') + '">' + ph(p, x[0], { natural: 1, cls: 'rv', sizes: '(max-width:820px) 92vw, 60vw', alt: p.name + ', ' + T(x[1]) }) + '</span>'; }).join('') +
        '</div><figcaption class="meta"><span>' + T(SQT) + '</span><ol class="seq-steps">' +
        SQ.map(function (x, i) { return '<li><button type="button" data-step="' + i + '"' + (i === 0 ? ' aria-pressed="true"' : ' aria-pressed="false"') + '><b>' + nn(i + 1) + '</b>' + T(x[1]) + '</button></li>'; }).join('') + '</ol></figcaption></figure>' : '';
    var spread = (seq || IM[sk] || IM[ax]) ? '<div class="x-spread wrap grid">' + (seq ? seq : '') +
        (!seq && IM[sk] ? cut(p, sk, 'x-sk', '(max-width:820px) 92vw, 62vw', T('Section and plan. Floor, walls, ceiling and what sits between them.')) : '') +
        (IM[ax] ? cut(p, ax, 'x-axo', '(max-width:820px) 92vw, 48vw', T('Architectural elements'), (PR.el || []).map(function (m, i) { return '<li><b>' + nn(i + 1) + '</b>' + esc(t(m)) + '</li>'; }).join('')) : '') + '</div>' : '';
    var mats = IM[mt] ? '<div class="x-mat wrap grid">' + cut(p, mt, 'x-m', '(max-width:820px) 92vw, 56vw', T('Material samples'),
        (PR.mat || []).map(function (m, i) { return '<li><b>' + nn(i + 1) + '</b>' + esc(t(m)) + '</li>'; }).join('')) + '</div>' : '';
    var story = list.map(function (b, k) { return block(p, b, k) + (k === iRoom ? spread : '') + (k === iMat ? mats : ''); }).join('');
    return '<article class="top">' + head +
      '<div class="wrap"><dl class="facts rv">' + facts + '</dl>' +
        (p.imagery === 'render' ? '<p class="img-note meta">' + T(p.status === 'built' ? 'Built project. Images shown are design visualisations.' : 'In design. Images shown are design visualisations.') + '</p>' : '') + '</div>' +
      '<div class="story">' + (ten ? textBlock('Tension', ten) : '') + story + '</div>' +
      '<div class="chapter">' + braille('', true) + '</div>' +
      '<a class="p-next" href="' + href(next) + '"><div class="wrap p-next-in"><div><span class="meta">' + T('Next project') + ' // ' + code(next) + '</span><span class="display">' + esc(next.name) + '</span>' + go('View project') + '</div>' + ph(next, next.cover, { ratio: '3/2', cls: 'bw', sizes: '(max-width:820px) 92vw, 40vw' }) + '</div></a>' +
      '<section class="p-cta wrap"><h2 class="h2">' + T('Want a place like this?') + '</h2><p class="lede">' + T('Free consultation, no obligation. No drawings or budget needed yet. We reply within one working day.') + '</p>' + lineCta((LANG === 'th' ? 'สวัสดีครับ/ค่ะ เห็นงาน ' : 'Hello, I saw ') + p.name + (LANG === 'th' ? ' บนเว็บ อยากได้แบบนี้ ขอปรึกษาหน่อยครับ/ค่ะ' : ' on your website and would like something like it.')) + '</section>' +
      '<div class="wrap"><div class="p-foot meta"><a href="#/work">← ' + T('Projects') + '</a><a href="#/contact">' + T('Start a project') + ' →</a></div></div></article>';
  }
  function initProject() {
    var pr = $('progress'); pr.hidden = false;
    var on = function () { var h = doc.body.scrollHeight - innerHeight; pr.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')'; };
    addEventListener('scroll', on, { passive: true }); on();
    cleanup.push(function () { removeEventListener('scroll', on); pr.hidden = true; });
  }

  /* --- studio --- */
  /* services and process: shared by the home page and the studio page */
  var prac = [['Architecture', 'The building, the frontage, the way in.'], ['Interiors', 'Plan, furniture, joinery, every surface.'], ['Light', 'Shadow first. Light where it matters.']];
  var steps = [['Brief', 'A short form or a message. Two minutes.'], ['Call', '20 minutes. Idea, site, budget and timing.'], ['Site visit', 'We read the space in person, before we draw anything.'], ['Proposal', 'Scope, fee and schedule, in writing.']];
  function rows(list) {
    return '<ol class="rows">' + list.map(function (x, i) { return '<li class="rv"><span class="meta">' + nn(i + 1) + '</span><h3 class="h3">' + T(x[0]) + '</h3><p>' + T(x[1]) + '</p></li>'; }).join('') + '</ol>';
  }
  function studio() {
    var S = D.studioImages, a = S.lead, f = C.founder || {};
    var own = function (key) { return P.filter(function (p) { return p.images && p.images[key]; })[0] || P[0]; };
    var capt = function (key) { var p = own(key); return '<figcaption class="meta"><b>' + code(p) + '</b><span>' + esc(p.name) + '</span></figcaption>'; };
    var prin = [['Plan first, then style.', 'Seating, kitchen flow and storage are worked out before anything is decorated, so the place runs smoothly.'], ['Looks right day and night.', 'Lighting is planned for every hour you are open, not only for photos.'], ['A place people remember.', 'One idea carried through the whole room, so guests recognise it and come back.'], ['Room to breathe.', 'We leave space where it helps, so the room never feels cramped.'], ['Materials that last.', 'Real materials chosen to age well and stay easy to clean.'], ['Built around how you use it.', 'Every decision answers to how your staff and guests actually move.']];
    return '<section class="top wrap">' + bar('—', 'Studio', '<span class="muted">' + T('Bangkok') + '</span>') +
        '<div class="st-head"><h1 class="display">' + T('Designed to be used, not just admired.') + '</h1>' +
        '<p class="lede muted rv">' + T('art. designs restaurants, cafés and homes in Bangkok. Beautiful, easy to use, and within your budget.') + '</p></div></section>' +
      '<figure class="wrap">' + ph(own(a), a, { cls: 'rvi st-lead', sizes: '(max-width:1440px) 90vw, 1280px' }) + capt(a) + '</figure>' +

      '<section class="name-sec wrap">' + bar('01', 'Our name') + '<div class="cols2"><div class="mark rv">' + braille() + '</div>' +
        '<div><h2 class="h2 rv">' + T('Felt, not only seen.') + '</h2><p class="body rv">' + T('Our mark is the word art in Braille, a word you read without looking. We reveal only what should be seen, and let the rest be felt.') + '</p></div></div></section>' +

      '<section class="prac wrap">' + bar('02', 'What we do') + rows(prac) +
        '<p class="prac-note rv">' + T('art. is a design studio. We do not build. For construction and joinery, we introduce contractor partners in Thailand that we work with regularly.') + '</p></section>' +

      '<div class="wrap grid st-imgs"><figure>' + ph(own(S.second), S.second, { natural: true, sizes: '(max-width:820px) 82vw, 52vw' }) + capt(S.second) + '</figure><figure>' + ph(own(S.third), S.third, { natural: true, sizes: '(max-width:820px) 60vw, 30vw' }) + capt(S.third) + '</figure></div>' +

      '<section class="prin band"><div class="wrap">' + bar('03', 'How we design') + rows(prin) + '</div></section>' +
      '<section class="proc wrap">' + bar('04', 'Process') + rows(steps) + '</section>' +
      (f.name ? '<section class="founder wrap">' + bar('05', f.role || 'Studio') + '<div class="cols2"><h2 class="h2">' + esc(f.name) + '</h2><p class="body muted">' + esc(f.bio || '') + '</p></div></section>' : '') +
      invite('—');
  }

  /* --- contact --- */
  var FAQ = [
    ['What kinds of projects do you take on?', 'Restaurants, bars and music venues, cafés and private residences: architecture, interiors and light.'],
    ['Do you build?', 'art. is a design studio. We do not build. For construction and joinery, we introduce contractor partners in Thailand that we work with regularly.'],
    ['What should I send first?', 'The location, rough size, budget range and timing. Photos or plans of the site help if you have them.'],
    ['How is the fee set?', 'After the call and the site visit, we send a written proposal with scope, fee and schedule.']
  ];
  var TYPES = ['Restaurant', 'Bar', 'Café', 'Residence', 'Hotel', 'Other'];
  function opt(list) { return '<option value="">' + T('Select') + '</option>' + list.map(function (o) { return '<option value="' + esc(o) + '">' + T(o) + '</option>'; }).join(''); }
  function contact() {
    var key = D.contactImage, own = P.filter(function (p) { return p.images && p.images[key]; })[0];
    var hasLine = C.line && C.lineUrl;
    return '<section class="top wrap">' + bar('—', 'Contact', '<span class="muted">' + T('Six questions. Two minutes.') + '</span>') +
      '<div class="p-title"><h1 class="display">' + T('Start a project.') + '</h1></div>' +
      '<div class="ct"><form id="brief" name="brief" novalidate><p hidden><label>Leave empty <input name="bot-field" id="f-bot"></label></p>' +
        '<fieldset><legend class="meta">' + T('Project type') + '</legend><div class="chips">' + TYPES.map(function (x, i) { return '<input type="radio" name="type" id="ty' + i + '" value="' + esc(x) + '"><label for="ty' + i + '">' + T(x) + '</label>'; }).join('') + '</div></fieldset>' +
        '<div class="row2"><div class="field"><label class="fl meta" for="f-loc">' + T('Location') + '</label><input id="f-loc" type="text" placeholder="' + T('e.g. Sukhumvit, Bangkok') + '"></div>' +
        '<div class="field"><label class="fl meta" for="f-size">' + T('Size') + '</label><select id="f-size">' + opt(['Under 30 sqm (kiosk, small café)', '30–100 sqm', '100–250 sqm', '250–500 sqm', 'Over 500 sqm', 'Not sure yet']) + '</select></div></div>' +
        '<div class="row2"><div class="field"><label class="fl meta" for="f-date">' + T('Target completion') + '</label><input id="f-date" type="month"></div>' +
        '<div class="field"><label class="fl meta" for="f-budget">' + T('Budget') + '</label><select id="f-budget">' + opt(['Under 500k THB', '500k–1M THB', '1–3M THB', '3–8M THB', 'Over 8M THB', 'Not sure yet', 'Prefer to discuss']) + '</select></div></div>' +
        '<div class="field"><label class="fl meta" for="f-note">' + T('The idea, in a sentence') + '</label><textarea id="f-note" rows="3" placeholder="' + T('A 40-seat omakase counter. Dark, quiet, timber and stone.') + '"></textarea></div>' +
        '<div class="row2"><div class="field"><label class="fl meta" for="f-name">' + T('Your name') + '</label><input id="f-name" type="text" autocomplete="name" required></div>' +
        '<div class="field"><label class="fl meta" for="f-contact">' + T('Email, LINE or phone') + '</label><input id="f-contact" type="text" autocomplete="email" required></div></div>' +
        '<p class="err" id="err" role="alert"></p>' +
        '<div class="form-end"><button class="btn" type="submit">' + T('Prepare my brief') + '<span aria-hidden="true">→</span></button><p>' + T('We use these details only to reply to your enquiry.') + ' <a class="lk" href="#/privacy">' + T('Privacy Notice') + '</a></p></div>' +
        '<div class="ready" id="ready" hidden tabindex="-1"><span class="meta" id="readyMsg">' + T('Your brief is ready. Send it to us:') + '</span><pre id="briefText"></pre>' +
        '<div class="acts">' + (C.line ? '<a class="btn" id="sendLine" href="#" target="_blank" rel="noopener">' + (LANG === 'th' ? 'ส่งทาง LINE' : 'Send on LINE') + '</a>' : '') + '<a class="btn' + (C.line ? ' ghost' : '') + '" id="sendMail" href="#">' + T('Send by email') + '</a><button class="btn ghost" type="button" id="copyBrief">' + T('Copy brief') + '</button>' +
        (hasLine ? '<a class="btn ghost" href="' + esc(C.lineUrl) + '" target="_blank" rel="noopener">' + T('Send on LINE') + '</a>' : '') + '</div></div></form>' +

      '<aside>' + (own ? ph(own, key, { natural: true, sizes: '32vw' }) : '') +
        '<dl class="direct"><div><dt class="meta">' + T('Email') + '</dt><dd class="v num"><a href="mailto:' + esc(C.email) + '" id="mail">' + esc(C.email) + '</a></dd><button class="meta" type="button" data-copy="mail">' + T('Copy') + '</button></div>' +
        (hasLine ? '<div><dt class="meta">LINE</dt><dd class="v"><a class="lk" href="' + esc(C.lineUrl) + '" target="_blank" rel="noopener">' + T('Add us on LINE') + ' →</a></dd><span></span></div>' : '') +
        (hasLine ? '<div class="line-qr"><img src="assets/brand/line-qr.png" width="120" height="120" alt="LINE QR code for art. ' + esc(C.line) + '"><span class="meta">' + T('Scan to add us on LINE') + '</span></div>' : '') +
        (C.messenger ? '<div><dt class="meta">Messenger</dt><dd class="v"><a class="lk" href="' + esc(C.messenger) + '" target="_blank" rel="noopener">' + (LANG === 'th' ? 'ทักทาง Facebook' : 'Message us on Facebook') + ' →</a></dd><span></span></div>' : '') +
        (C.instagram ? '<div><dt class="meta">Instagram</dt><dd class="v"><a class="lk" href="' + esc(C.instagram) + '" target="_blank" rel="noopener">' + (LANG === 'th' ? 'ดูงานและทักใน IG' : 'Work and DMs on Instagram') + ' →</a></dd><span></span></div>' : '') +
        (C.phone ? '<div><dt class="meta">' + T('Phone') + '</dt><dd class="v num"><a id="phone" href="tel:' + esc(C.phone.replace(/[^+\d]/g, '')) + '">' + esc(C.phone) + '</a></dd><button class="meta" type="button" data-copy="phone">' + T('Copy') + '</button></div>' : '') +
        '<div><dt class="meta">' + T('Studio') + '</dt><dd class="v">' + T('Bangkok') + '</dd><span></span></div></dl>' +
        (C.line ? '<div class="qbox"><h3 class="meta">' + (LANG === 'th' ? 'ไม่รู้จะเริ่มพิมพ์อะไร? แตะส่งทาง LINE ได้เลย' : 'Not sure what to write? Tap one to send on LINE') + '</h3>' + quickLinks() + '</div>' : '') +
        '<div class="next3"><h3 class="meta">' + T('What happens next') + '</h3><ol>' + ['We reply within one working day.', 'A 20-minute call about the idea, site and timing.', 'A site visit, then a written proposal.'].map(function (x) { return '<li>' + T(x) + '</li>'; }).join('') + '</ol></div></aside></div>' +
      '<div class="faq">' + bar('—', 'Questions') + FAQ.map(function (q) { return '<details class="rv"><summary class="h3">' + T(q[0]) + '</summary><p>' + T(q[1]) + '</p></details>'; }).join('') + '</div></section>' +
      '<section class="talk" aria-label="' + T('Direct contact') + '"><span class="ghost-t" aria-hidden="true">' + T("Let's talk.") + '</span>' +
        '<div class="talk-in meta"><a class="lk num" href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a>' + (hasLine ? '<a class="lk" href="' + esc(C.lineUrl) + '" target="_blank" rel="noopener">LINE ' + esc(C.line) + '</a>' : '') + '</div></section>';
  }
  function copyText(txt, btn, label) {
    var ok = function () { btn.textContent = t('Copied'); setTimeout(function () { btn.textContent = t(label); }, 1600); };
    try { navigator.clipboard.writeText(txt).then(ok, function () {}); } catch (e) {}
  }
  function initContact() {
    var form = $('brief'), ready = $('ready'), err = $('err'), bt = $('briefText');
    /* ?type=Restaurant (from the landing pages) preselects the project type */
    var qs = PATH ? location.search : (location.hash.indexOf('?') > -1 ? location.hash.slice(location.hash.indexOf('?')) : ''), qm = /[?&]type=([^&]+)/.exec(qs);
    if (qm) { var pre = form.querySelector('input[name=type][value="' + decodeURIComponent(qm[1]).replace(/"/g, '') + '"]'); if (pre) pre.checked = true; }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (id) { return $(id).value.trim(); };
      var type = (form.querySelector('input[name=type]:checked') || {}).value || '';
      if (!type) { err.textContent = t('Choose a project type.'); form.querySelector('input[name=type]').focus(); return; }
      if (!g('f-name') || !g('f-contact')) { err.textContent = t('Add your name and how we can reach you.'); $(g('f-name') ? 'f-contact' : 'f-name').focus(); return; }
      err.textContent = '';
      var d = g('f-date'); if (d) { var p = d.split('-'); d = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][+p[1] - 1] + ' ' + p[0]; }
      var txt = ['NEW PROJECT // ' + type.toUpperCase(), '', 'Project type: ' + type, 'Location: ' + (g('f-loc') || '-'), 'Size: ' + (g('f-size') || '-'), 'Target completion: ' + (d || '-'), 'Budget: ' + (g('f-budget') || '-'), 'Idea: ' + (g('f-note') || '-'), '', 'Name: ' + g('f-name'), 'Contact: ' + g('f-contact')].join('\n');
      bt.textContent = txt;
      $('sendMail').href = 'mailto:' + (C.email || 'admin@artdot-studio.com') + '?subject=' + encodeURIComponent('New project // ' + type + (g('f-loc') ? ' // ' + g('f-loc') : '')) + '&body=' + encodeURIComponent(txt);
      if ($('sendLine')) $('sendLine').href = lineMsg(txt);
      function show(sent) {
        if (sent) track('generate_lead', { project_type: type, language: LANG });
        $('readyMsg').textContent = sent ? t('Thank you. Your brief has reached the studio. We reply within one working day.') : t('Your brief is ready. Send it to us:');
        $('sendMail').hidden = !!sent; if ($('sendLine')) $('sendLine').hidden = !!sent; ready.classList.toggle('sent', !!sent); ready.hidden = false;
        ready.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'nearest' }); ready.focus({ preventScroll: true });
      }
      /* on the live site the brief goes straight to the studio (Netlify Forms); otherwise the visitor sends it by email */
      /* static hosting (GitHub Pages): no form backend, so the visitor sends the brief on LINE or by email */
      track('brief_ready', { project_type: type, language: LANG }); show(false); return;
      var data = { 'form-name': 'brief', 'bot-field': g('f-bot'), type: type, location: g('f-loc'), size: g('f-size'), completion: d || '', budget: g('f-budget'), idea: g('f-note'), name: g('f-name'), contact: g('f-contact'), language: LANG };
      var btn = form.querySelector('button[type=submit]'); btn.disabled = true;
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: Object.keys(data).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(data[k]); }).join('&') })
        .then(function (r) { show(r.ok); }, function () { show(false); })
        .then(function () { btn.disabled = false; });
    });
    $('copyBrief').addEventListener('click', function () {
      copyText(bt.textContent, this, 'Copy brief');
      var r = doc.createRange(); r.selectNodeContents(bt); var s = getSelection(); s.removeAllRanges(); s.addRange(r);
    });
    main.querySelectorAll('[data-copy]').forEach(function (b) { b.addEventListener('click', function () { copyText($(b.dataset.copy).textContent, b, 'Copy'); }); });
  }


  /* --- landing pages: restaurant design / home design (ad destinations) --- */
  var LAND = {
    restaurant: {
      type: 'Restaurant', hero: 'tankyu', bar: ['Restaurant design', 'ออกแบบร้านอาหาร'],
      h1: ['A restaurant designed to the budget you set.', 'ออกแบบร้านให้อยู่ในงบที่คุณตั้ง'],
      lede: ['Restaurants, cafés and bars of every size, from a kiosk to a full dining room. Tell us your budget and we design within it. You see the room in 3D and know the prices before anything is built.', 'ร้านอาหาร คาเฟ่ บาร์ ทุกขนาด ตั้งแต่คีออสก์ถึงร้านใหญ่ บอกงบมา เราออกแบบให้อยู่ในงบนั้น เห็นร้านเป็นภาพสามมิติ และรู้ราคาก่อนลงมือก่อสร้าง'],
      est: true,
      cta: ['Free consultation', 'ปรึกษาฟรี'], cta2: ['See restaurant projects', 'ดูผลงาน'],
      why: [['A restaurant has to work, not only look good.', 'ร้านอาหารต้องทำงานได้ ไม่ใช่แค่สวย'], [
        ['A plan that earns', 'ผังที่ทำเงินได้', 'Seat count, service routes where staff and guests do not cross, and speed of service, drawn before anything is built.', 'จำนวนที่นั่ง ทางเดินพนักงานกับลูกค้าที่ไม่ตัดกัน และความเร็วในการบริการ วางไว้ในแบบก่อนเริ่มก่อสร้าง'],
        ['Atmosphere that tells your brand', 'บรรยากาศที่เล่าแบรนด์ของคุณ', 'Light, material and sound that make guests remember the place from the first step in.', 'แสง วัสดุ และเสียง ที่ทำให้ลูกค้าจำร้านได้ตั้งแต่ก้าวแรก'],
        ['Corners guests want to photograph', 'มุมที่ลูกค้าอยากถ่ายรูป', 'Photo moments are planned into the room, because that is how a new restaurant gets shared.', 'วางจุดถ่ายรูปไว้ในแบบ เพราะร้านใหม่ถูกแชร์ต่อจากภาพถ่ายของลูกค้า'],
        ['Easy to clean, easy to keep', 'ดูแลง่าย ใช้งานได้นาน', 'Materials and details chosen so cleaning is quick and upkeep stays low.', 'เลือกวัสดุและรายละเอียดให้ทำความสะอาดง่าย และค่าดูแลรักษาต่ำ']]],
      scope: [['What art. does for you', 'สิ่งที่ art. ทำให้คุณ'], [
        ['Concept and layout', 'Concept และผังการใช้งาน', 'Zoning, circulation, seating, bar and kitchen interface, mood board and material direction.', 'โซนนิ่ง ทางสัญจร ที่นั่ง จุดเชื่อมบาร์และครัว มูดบอร์ดและทิศทางวัสดุ'],
        ['3D visualisation', 'ภาพสามมิติ', 'Every main zone drawn in 3D, so you decide before spending on construction.', 'ทุกโซนหลักเป็นภาพสามมิติ ให้คุณตัดสินใจก่อนเสียเงินก่อสร้างจริง'],
        ['Lighting design', 'ออกแบบแสง', 'Fixture positions, lux per zone, colour temperature and scenes for day, evening and closing.', 'ตำแหน่งไฟ ค่า lux ต่อโซน อุณหภูมิสี และฉากแสงช่วงกลางวัน เย็น และปิดร้าน'],
        ['Materials and furniture', 'วัสดุและเฟอร์นิเจอร์', 'Every material coded, every furniture item with model, size, supplier, price and lead time.', 'วัสดุมีรหัสครบทุกรายการ เฟอร์นิเจอร์ระบุรุ่น ขนาด ร้านค้า ราคา และระยะเวลาสั่งของ'],
        ['Construction drawings', 'แบบก่อสร้าง', 'A full set for your contractor, matching the 3D you approved.', 'ชุดแบบครบสำหรับผู้รับเหมา ตรงกับภาพสามมิติที่คุณอนุมัติ'],
        ['Contractors', 'ผู้รับเหมา', 'art. does not build. We introduce contractors we work with regularly.', 'art. ไม่ได้ก่อสร้างเอง เราแนะนำผู้รับเหมาที่ทำงานด้วยกันเป็นประจำ'],
        ['Site supervision (optional)', 'ดูแลงานก่อสร้าง (เลือกเพิ่มได้)', 'Weekly site checks and progress reports, and contractor quotes compared for you.', 'ตรวจหน้างานและรายงานความคืบหน้าทุกสัปดาห์ และช่วยเปรียบเทียบใบเสนอราคาผู้รับเหมา']]],
      work: ['restaurant', 'tankyu', 'kagego', 'khao-soi-song-wat', 'monnaie', 'mien-thonglor', 'table-of-contents'],
      faq: [
        ['I do not know my budget yet. Can we still talk?', 'ยังไม่รู้งบ คุยได้ไหม', 'Yes. Use the estimate above for a first range, then we refine it with you from the size, the site and the level of finish you want.', 'ได้ ลองใช้ตัวประเมินด้านบนเพื่อดูช่วงงบคร่าวๆ ก่อน แล้วเราช่วยปรับให้ชัดขึ้นจากขนาด สภาพพื้นที่ และระดับงานที่คุณต้องการ'],
        ['Is my place too small?', 'ร้านเล็ก รับไหม', 'No. We take kiosks and small cafés as seriously as full restaurants. A small space needs more care, not less.', 'รับ เราให้ความสำคัญกับคีออสก์และคาเฟ่เล็กเท่ากับร้านใหญ่ พื้นที่เล็กยิ่งต้องคิดละเอียด'],
        ['How do you keep the budget from growing?', 'กันงบบานปลายยังไง', 'We agree the budget first and design to it. Every material and furniture item is listed with its price, contractor quotes are compared before building, and any change comes with its cost before you approve it.', 'ตกลงงบกันก่อนแล้วออกแบบตามงบ วัสดุและเฟอร์นิเจอร์ทุกรายการระบุราคา เทียบใบเสนอราคาผู้รับเหมาก่อนสร้าง และทุกการเปลี่ยนแปลงแจ้งผลต่องบให้คุณก่อนอนุมัติ'],
        ['Is the consultation really free?', 'ปรึกษาฟรีจริงไหม', 'Yes. We listen to your idea and see whether we are a good fit. No fee, and no need to decide on the spot.', 'จริง เราฟังไอเดียของคุณและดูว่าเหมาะกันไหม ไม่มีค่าใช้จ่าย และไม่ต้องตัดสินใจทันที'],
        ['What should I prepare?', 'ต้องเตรียมอะไรก่อนคุย', 'Location, rough size, budget range and the date you want to open. Photos of the site and of restaurants you like help.', 'ที่ตั้ง ขนาดคร่าวๆ งบประมาณ และวันที่อยากเปิด ถ้ามีภาพหน้างานและภาพร้านที่ชอบจะช่วยได้มาก'],
        ['How much will it cost?', 'ค่าออกแบบเท่าไร', 'It depends on size and scope. After the call and a site visit we send a written proposal with scope, fee and schedule.', 'ขึ้นกับขนาดและขอบเขตงาน หลังคุยและดูหน้างาน เราส่งใบเสนอราคาเป็นลายลักษณ์อักษร มีขอบเขต ค่าบริการ และกำหนดการ'],
        ['New space or an existing one?', 'พื้นที่ใหม่ หรือปรับปรุงร้านเดิม', 'Both. Tell us about the space and we will say what is possible.', 'รับทั้งสองแบบ เล่าพื้นที่ให้ฟัง แล้วเราจะบอกว่าทำอะไรได้บ้าง']],
      close: ['Budget set or not yet, talk to us first.', 'มีงบแล้ว หรือยังไม่รู้งบ คุยกับเราก่อนได้เลย']
    },
    home: {
      type: 'Residence', hero: 'kkh', bar: ['Home design', 'ออกแบบบ้าน'],
      h1: ['A home resolved before it is built.', 'บ้านที่ลงตัว ตั้งแต่ก่อนก่อสร้าง'],
      lede: ['art. is a Bangkok interior design studio. We design homes around how you live: plan, light, materials and built-in furniture, and you see every room in 3D before construction starts.', 'art. เป็นสตูดิโอออกแบบภายในในกรุงเทพฯ เราออกแบบบ้านตามวิถีชีวิตของคุณ ทั้งผัง แสง วัสดุ และเฟอร์นิเจอร์บิวต์อิน และให้คุณเห็นทุกห้องในภาพสามมิติก่อนเริ่มก่อสร้าง'],
      cta: ['Free consultation', 'ปรึกษาฟรี'], cta2: ['See residential projects', 'ดูผลงาน'],
      why: [['A home is judged by daily life.', 'บ้านวัดกันที่ชีวิตประจำวัน'], [
        ['A plan built on how you live', 'ผังที่ออกแบบตามวิถีชีวิต', 'Who lives there, how they move through the day, where they cook, work and rest.', 'ใครอยู่ในบ้าน ใช้ชีวิตแต่ละวันอย่างไร ทำครัว ทำงาน และพักผ่อนตรงไหน'],
        ['Light and privacy', 'แสงและความเป็นส่วนตัว', 'Daylight where you want it, shade and privacy where you need it, with warm light at night.', 'ให้แสงธรรมชาติเข้าในที่ที่ต้องการ มีร่มเงาและความเป็นส่วนตัวในที่ที่ควรมี และแสงอุ่นยามค่ำ'],
        ['Built-ins that fit real life', 'บิวต์อินที่ใช้ได้จริง', 'Cabinets drawn around your real appliances and sockets, and measured on site before anything is made.', 'ตู้ออกแบบตามขนาดเครื่องใช้ไฟฟ้าและตำแหน่งปลั๊กจริง และวัดหน้างานก่อนสั่งผลิตทุกครั้ง'],
        ['Easy to live with for years', 'อยู่สบายได้นานหลายปี', 'Materials and details chosen to age well and stay easy to look after.', 'เลือกวัสดุและรายละเอียดให้อยู่ได้นานและดูแลง่าย']]],
      scope: [['What art. does for you', 'สิ่งที่ art. ทำให้คุณ'], [
        ['Concept and layout', 'Concept และผังการใช้งาน', 'Zoning, circulation, furniture plan, mood board and material direction.', 'โซนนิ่ง ทางสัญจร ผังเฟอร์นิเจอร์ มูดบอร์ดและทิศทางวัสดุ'],
        ['3D visualisation', 'ภาพสามมิติ', 'Every main room in 3D, so you decide before construction.', 'ทุกห้องหลักเป็นภาพสามมิติ ให้คุณตัดสินใจก่อนก่อสร้าง'],
        ['Built-in furniture', 'เฟอร์นิเจอร์บิวต์อิน', 'Kitchens, wardrobes and joinery designed and detailed, measured on site before production.', 'ครัว ตู้เสื้อผ้า และงานไม้ ออกแบบและเขียนรายละเอียด วัดหน้างานจริงก่อนผลิต'],
        ['Lighting design', 'ออกแบบแสง', 'Fixture positions, lux per room, colour temperature and dimming.', 'ตำแหน่งไฟ ค่า lux แต่ละห้อง อุณหภูมิสี และการหรี่ไฟ'],
        ['Materials and furniture', 'วัสดุและเฟอร์นิเจอร์', 'Every material coded, every loose furniture item with model, size, price and lead time.', 'วัสดุมีรหัสครบ เฟอร์นิเจอร์ลอยตัวระบุรุ่น ขนาด ราคา และระยะเวลาสั่งของ'],
        ['Construction drawings', 'แบบก่อสร้าง', 'A full set for your contractor, matching the 3D you approved.', 'ชุดแบบครบสำหรับผู้รับเหมา ตรงกับภาพสามมิติที่คุณอนุมัติ'],
        ['Contractors and site checks', 'ผู้รับเหมาและตรวจหน้างาน', 'art. does not build. We introduce contractors we trust, and can check the site weekly if you choose that service.', 'art. ไม่ได้ก่อสร้างเอง เราแนะนำผู้รับเหมาที่ไว้ใจได้ และตรวจหน้างานทุกสัปดาห์ได้ถ้าเลือกบริการนี้']]],
      note: ['Building a new house? Talk to us before the plans are locked.', 'กำลังสร้างบ้านใหม่? คุยกับเราก่อนแบบถูกล็อก', 'Sockets, lights, openings and services are cheap to settle on paper and expensive to change on site. The earlier an interior designer joins, the fewer changes you pay for.', 'ตำแหน่งปลั๊ก ไฟ ช่องเปิด และงานระบบ แก้ในแบบถูกกว่าแก้หน้างานมาก ยิ่งให้นักออกแบบภายในเข้ามาเร็ว ยิ่งเสียค่าแก้ทีหลังน้อย'],
      work: ['residence', 'kkh', 'house-885', 'house-08', 'ribs', 'paradolar'],
      faq: [
        ['Is the consultation really free?', 'ปรึกษาฟรีจริงไหม', 'Yes. We listen to your plans and see whether we are a good fit. No fee, and no need to decide on the spot.', 'จริง เราฟังแผนของคุณและดูว่าเหมาะกันไหม ไม่มีค่าใช้จ่าย และไม่ต้องตัดสินใจทันที'],
        ['What should I prepare?', 'ต้องเตรียมอะไรก่อนคุย', 'Location, plot or floor plan if you have one, number of people living there, budget range and target move-in date.', 'ที่ตั้ง แปลนหรือแบบบ้านถ้ามี จำนวนผู้อยู่อาศัย งบประมาณ และช่วงเวลาที่อยากเข้าอยู่'],
        ['How much will it cost?', 'ค่าออกแบบเท่าไร', 'It depends on size and scope. After the call and a site visit we send a written proposal with scope, fee and schedule.', 'ขึ้นกับขนาดและขอบเขตงาน หลังคุยและดูหน้างาน เราส่งใบเสนอราคาเป็นลายลักษณ์อักษร มีขอบเขต ค่าบริการ และกำหนดการ'],
        ['Do you share client names?', 'เปิดเผยชื่อลูกค้าไหม', 'Never without written permission. Residences are shown by project code only.', 'ไม่เปิดเผยหากไม่ได้รับอนุญาตเป็นลายลักษณ์อักษร บ้านพักอาศัยแสดงด้วยรหัสโปรเจกต์เท่านั้น']],
      close: ['Planning a home? Talk to us first.', 'กำลังวางแผนบ้าน? คุยกับเราก่อน']
    }
  };
  var LPROC = [
    ['Talk', 'คุยกัน', 'Free. Your idea, the site, budget and timing.', 'ฟรี ไอเดีย พื้นที่ งบประมาณ และช่วงเวลา'],
    ['Site visit', 'ดูหน้างาน', 'We read the space in person before drawing anything.', 'เราอ่านพื้นที่จริงก่อนเริ่มวาด'],
    ['Written proposal', 'ใบเสนอราคา', 'Scope, fee and schedule in writing, before any work starts.', 'ขอบเขต ค่าบริการ และกำหนดการเป็นลายลักษณ์อักษร ก่อนเริ่มงาน'],
    ['Design in stages', 'ออกแบบเป็นขั้น', 'Concept, development, then construction drawings. You approve each stage before the next begins.', 'Concept พัฒนาแบบ แล้วแบบก่อสร้าง คุณอนุมัติทุกขั้นก่อนไปขั้นต่อไป']
  ];
  var LTRUST = [
    ['A design studio, not a builder', 'สตูดิโอออกแบบ ไม่ใช่ผู้รับเหมา', 'We design and check. Construction is done by contractors, which keeps our advice independent.', 'เราออกแบบและตรวจงาน การก่อสร้างเป็นของผู้รับเหมา คำแนะนำของเราจึงเป็นกลาง'],
    ['You talk to the designer', 'คุณคุยกับผู้ออกแบบโดยตรง', 'The designer who leads the studio works on every project, from the first call to handover.', 'นักออกแบบผู้ก่อตั้งสตูดิโอดูแลทุกโปรเจกต์เอง ตั้งแต่โทรคุยครั้งแรกจนส่งมอบ'],
    ['No numbers we have not checked', 'ไม่ให้ตัวเลขที่ยังไม่ได้ตรวจ', 'Prices and dates are given after the site visit, in writing, never guessed on the first call.', 'ราคาและกำหนดการแจ้งหลังดูหน้างาน เป็นลายลักษณ์อักษร ไม่เดาตั้งแต่สายแรก']
  ];
  var LBUDGET = [
    ['Set the budget together', 'ตั้งงบด้วยกันตั้งแต่วันแรก', 'Before any drawing, we agree what you want to spend and what it must cover.', 'ก่อนเริ่มวาด เราตกลงกันว่าจะใช้งบเท่าไร และงบนั้นต้องครอบคลุมอะไรบ้าง'],
    ['Design to that budget', 'ออกแบบและเลือกวัสดุตามงบ', 'Every material and furniture item is listed with its price, so the design and the money move together.', 'วัสดุและเฟอร์นิเจอร์ทุกรายการระบุราคา แบบกับงบจึงเดินไปด้วยกันตลอด'],
    ['Know the price before you build', 'รู้ราคาก่อนลงมือสร้าง', 'Contractor quotes are compared before construction, and any change comes with its cost before you approve it.', 'เทียบใบเสนอราคาผู้รับเหมาก่อนสร้าง และทุกการเปลี่ยนแปลงแจ้งผลต่องบให้คุณก่อนอนุมัติ']
  ];
  var LSIZE = [
    ['Kiosk · small café', 'คีออสก์ · คาเฟ่เล็ก', 'Under 30 sqm. Every centimetre has to work: counter, storage, queue and one corner people photograph.', 'ไม่เกิน 30 ตร.ม. ทุกเซนติเมตรต้องใช้งานได้ ทั้งเคาน์เตอร์ ที่เก็บของ ที่ต่อคิว และมุมที่คนอยากถ่ายรูป'],
    ['Café · mid-size restaurant', 'คาเฟ่ · ร้านขนาดกลาง', '30–150 sqm. Seating, kitchen flow and an atmosphere that brings guests back.', '30–150 ตร.ม. ผังที่นั่ง การทำงานของครัว และบรรยากาศที่ทำให้ลูกค้ากลับมา'],
    ['Restaurant · bar · large venue', 'ร้านอาหาร · บาร์ · ร้านใหญ่', 'Over 150 sqm. Zoning, service routes, lighting scenes and a full set of drawings for the contractor.', 'มากกว่า 150 ตร.ม. แบ่งโซน ทางบริการ ฉากแสง และแบบก่อสร้างครบชุดสำหรับผู้รับเหมา']
  ];
  /* budget estimate: THB per sqm for interior fit-out, from art. project costs */
  var EST = { basic: 25000, standard: 45000, premium: 75000 }, ETM = [1, 1.2, 1.1, 0.9];
  function estBlock(l) {
    var types = LANG === 'th' ? ['คาเฟ่', 'ร้านอาหาร', 'บาร์', 'คีออสก์'] : ['Café', 'Restaurant', 'Bar', 'Kiosk'];
    var lv = [['basic', 'Essential', 'เริ่มต้น', 'What it needs, done well', 'ทำเฉพาะที่จำเป็น แต่ทำดี'], ['standard', 'Standard', 'มาตรฐาน', 'The level most shops choose', 'ระดับที่ร้านส่วนใหญ่เลือก'], ['premium', 'Premium', 'พรีเมียม', 'Signature materials and detail', 'วัสดุและรายละเอียดพิเศษ']];
    return '<section class="est band" id="est"><div class="wrap">' + bar('—', l(['Not sure of your budget?', 'ยังไม่รู้งบ?']), '<span class="muted">' + esc(l(['30-second estimate', 'ประเมินคร่าวๆ ใน 30 วินาที'])) + '</span>') +
      '<h2 class="h2 rv">' + esc(l(['See a budget range for a shop like yours.', 'ดูช่วงงบคร่าวๆ สำหรับร้านแบบของคุณ'])) + '</h2>' +
      '<form class="est-f" onsubmit="return false">' +
        '<fieldset><legend class="meta">' + esc(l(['1. Type of shop', '1. ร้านแบบไหน'])) + '</legend><div class="chips">' + types.map(function (x, i) { return '<input type="radio" name="et" id="et' + i + '" data-m="' + ETM[i] + '" value="' + esc(x) + '"' + (i === 0 ? ' checked' : '') + '><label for="et' + i + '">' + esc(x) + '</label>'; }).join('') + '</div></fieldset>' +
        '<div class="field"><label class="fl meta" for="ea">' + esc(l(['2. Floor area, sqm', '2. พื้นที่ประมาณกี่ ตร.ม.'])) + '</label><input id="ea" type="number" inputmode="numeric" min="5" max="2000" value="50"></div>' +
        '<fieldset><legend class="meta">' + esc(l(['3. Level of finish', '3. ระดับงาน'])) + '</legend><div class="chips est-lv">' + lv.map(function (x, i) { return '<input type="radio" name="el" id="el' + i + '" value="' + x[0] + '"' + (i === 1 ? ' checked' : '') + '><label for="el' + i + '"><b>' + esc(LANG === 'th' ? x[2] : x[1]) + '</b><small>' + esc(LANG === 'th' ? x[4] : x[3]) + '</small></label>'; }).join('') + '</div></fieldset>' +
      '</form>' +
      '<div class="est-out" aria-live="polite"><p class="meta">' + esc(l(['Estimated budget', 'งบประมาณโดยประมาณ'])) + '</p><p class="est-n display" id="en">—</p>' +
        '<p class="est-note muted">' + esc(l(['Fit-out, building services and air-conditioning, based on Bangkok market rates. Excludes kitchen equipment and the design fee. The real figure depends on the site.', 'รวมงานตกแต่ง งานระบบ และแอร์ อิงราคาตลาดกรุงเทพฯ ไม่รวมอุปกรณ์ครัวและค่าออกแบบ ราคาจริงขึ้นกับสภาพพื้นที่'])) + '</p>' +
        '<p class="est-low">' + esc(l(['Smaller budget? Message us anyway. We help you decide what to do first.', 'งบน้อยกว่านี้? ทักมาได้ เราช่วยวางว่าควรทำส่วนไหนก่อน'])) + '</p>' +
        '<a class="btn" id="esend" href="#" target="_blank" rel="noopener" data-track="estimate_send">' + esc(l(['Send this to art. for a closer look', 'ส่งผลนี้ให้เราช่วยดูต่อ'])) + '<span aria-hidden="true">→</span></a>' +
        '<p class="assure-s meta">' + esc(l(['Free · no obligation · no contact details needed to see the estimate', 'ฟรี · ไม่มีข้อผูกมัด · ดูผลได้โดยไม่ต้องกรอกข้อมูลติดต่อ'])) + '</p></div>' +
    '</div></section>';
  }
  function initEst() {
    var box = main.querySelector('.est'); if (!box) return;
    if (/[?&]est=1/.test(location.hash + location.search)) setTimeout(function () { box.scrollIntoView({ behavior: 'auto' }); }, 350);
    var ea = $('ea'), en = $('en'), es = $('esend');
    function upd() {
      var a = Math.max(0, Math.min(2000, parseFloat(ea.value) || 0));
      var te = box.querySelector('[name=et]:checked'), t = te ? te.value : '', tm = te ? parseFloat(te.dataset.m) || 1 : 1;
      var k = (box.querySelector('[name=el]:checked') || {}).value || 'standard';
      var lvl = box.querySelector('[name=el]:checked + label b'); lvl = lvl ? lvl.textContent : '';
      if (!a) { en.textContent = '—'; return; }
      var c = a * EST[k] * tm, lo = c * 0.85, hi = c * 1.15, r;
      if (hi >= 1e6) { var f = function (n) { return String(Math.round(n / 1e4) / 100); }; r = '฿' + f(lo) + ' – ' + f(hi) + (LANG === 'th' ? ' ล้าน' : 'M'); }
      else { var g = function (n) { return (Math.round(n / 1e3) * 1e3).toLocaleString('en-US'); }; r = '฿' + g(lo) + ' – ' + g(hi); }
      en.textContent = r;
      var txt = LANG === 'th' ? 'สวัสดีครับ อยากทำ' + t + ' ประมาณ ' + a + ' ตร.ม. ระดับ' + lvl + ' (ประเมินจากเว็บได้ ' + r + ') อยากให้ช่วยดูต่อครับ' : 'Hello, I am planning a ' + t.toLowerCase() + ' of about ' + a + ' sqm, ' + lvl.toLowerCase() + ' level (website estimate ' + r + '). Could you take a closer look?';
      es.href = C.line ? lineMsg(txt) : 'mailto:' + C.email + '?subject=' + encodeURIComponent('Budget estimate') + '&body=' + encodeURIComponent(txt);
    }
    box.addEventListener('input', upd); box.addEventListener('change', upd); upd();
    main.querySelectorAll('[data-go="est"]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }); });
  }
  function landing(k) {
    var d = LAND[k], l = function (a) { return LANG === 'th' ? a[1] : a[0]; };
    var pair = function (r) { return LANG === 'th' ? [r[1], r[3]] : [r[0], r[2]]; };
    var hp = BY[d.hero], ctaHref = '#/contact?type=' + d.type;
    var cards = d.work.slice(1).map(function (id) { return BY[id]; }).filter(Boolean);
    var hasL = !!(C.line && C.lineUrl), thL = LANG === 'th' && hasL, N = 0;
    /* Thai visitors: LINE first. Everyone else: the brief form first, LINE as the alternative. */
    var main1 = thL ? '<a class="btn" href="' + esc(lineMsg('สวัสดีครับ/ค่ะ สนใจปรึกษา' + (k === 'home' ? 'ออกแบบบ้าน' : 'ออกแบบร้าน') + ' (ปรึกษาฟรี)')) + '" target="_blank" rel="noopener" data-track="hero_line">' + esc(l(d.cta)) + ' ทาง LINE<span aria-hidden="true">→</span></a>' : '<a class="btn" href="' + ctaHref + '">' + esc(l(d.cta)) + '<span aria-hidden="true">→</span></a>';
    var alt1 = thL ? '<a class="btn ghost" href="' + ctaHref + '">กรอกฟอร์ม</a>' : (hasL ? '<a class="btn ghost" href="' + esc(C.lineUrl) + '" target="_blank" rel="noopener">LINE ' + esc(C.line) + '</a>' : '');
    return '<section class="top wrap">' + bar('—', l(d.bar), '<span class="muted">' + T('Bangkok') + '</span>') +
        '<div class="st-head"><h1 class="display focus-in">' + esc(l(d.h1)) + '</h1><p class="lede muted rv">' + esc(l(d.lede)) + '</p></div>' +
        '<div class="ld-cta rv">' + main1 + (d.est ? '<a class="btn ghost" href="#" data-go="est">' + esc(l(['Not sure of budget? Estimate it', 'ยังไม่รู้งบ? ลองประเมิน'])) + '</a>' : '<a class="lk meta" href="#/work">' + esc(l(d.cta2)) + ' →</a>') + '</div>' +
        '<p class="assure-s meta rv">' + esc(l(['Free consultation · no obligation · reply within one working day', 'ปรึกษาฟรี · ไม่มีข้อผูกมัด · ตอบภายใน 1 วันทำการ'])) + '</p>' +
        (hasL ? '<div class="ld-ask rv"><p class="ld-ask-h">' + esc(l(['Talk directly to the designer. No drawings or budget needed, ask anything.', 'คุยกับนักออกแบบโดยตรง ไม่ต้องมีแบบ ไม่ต้องรู้งบ ถามอะไรก็ได้'])) + '</p><p class="meta">' + esc(l(['Or tap a question to send it now', 'หรือแตะคำถามด้านล่าง ส่งได้ทันที'])) + '</p>' + quickLinks(3, k === 'home') + '</div>' : '') +
        '</section>' +
      '<figure class="wrap"><div class="frost-host">' + ph(hp, hp.hero || hp.cover, { cls: 'rvi st-lead', eager: true, sizes: '(max-width:1440px) 90vw, 1280px' }) + frost(hp, { kicker: l(['Selected work', 'ผลงาน']) }) + '</div><figcaption class="meta"><b>' + code(hp) + '</b><span>' + esc(hp.name) + ' // ' + esc(pf(hp, 'type')) + '</span></figcaption></figure>' +
      (d.est ? '<section class="prac wrap">' + bar(nn(++N), l(['Budget control in three steps', 'คุมงบ 3 ขั้น'])) + rows(LBUDGET.map(pair)) + '</section>' +
        '<section class="prac wrap">' + bar(nn(++N), l(['Every size of shop', 'รับทุกขนาดร้าน'])) + rows(LSIZE.map(pair)) + '</section>' + estBlock(l) : '') +
      '<section class="prac wrap">' + bar(nn(++N), l(d.why[0])) + rows(d.why[1].map(pair)) + '</section>' +
      (d.note ? '<section class="ld-note band"><div class="wrap"><h2 class="h2 rv">' + esc(l([d.note[0], d.note[1]])) + '</h2><p class="body muted rv">' + esc(l([d.note[2], d.note[3]])) + '</p></div></section>' : '') +
      '<section class="prac wrap">' + bar(nn(++N), l(d.scope[0])) + rows(d.scope[1].map(pair)) + '</section>' +
      '<section class="prin band"><div class="wrap">' + bar(nn(++N), l(['How we work', 'วิธีทำงานของเรา'])) + rows(LPROC.map(pair)) + '</div></section>' +
      '<section class="wrap ld-work">' + bar(nn(++N), l(['Selected work', 'ผลงานที่เกี่ยวข้อง']), '<span class="muted">' + esc(l(['Design visualisations by art.', 'ภาพสามมิติจากงานออกแบบของ art.'])) + '</span>') +
        '<div class="pgrid wk-grid">' + cards.map(function (p) { return mcard(p, { sizes: '(max-width:820px) 92vw, 30vw' }); }).join('') + '</div>' +
        '<a class="lk sel2-all meta" href="#/work">' + T('All projects') + ' (' + P.length + ') →</a></section>' +
      '<section class="prac wrap">' + bar(nn(++N), l(['What to know before we start', 'สิ่งที่ควรรู้ก่อนเริ่ม'])) + rows(LTRUST.map(pair)) + '</section>' +
      '<section class="wrap faq">' + bar(nn(++N), l(['Questions', 'คำถามที่พบบ่อย'])) + d.faq.map(function (q) { var a = pair(q); return '<details class="rv"><summary class="h3">' + esc(a[0]) + '</summary><p>' + esc(a[1]) + '</p></details>'; }).join('') + '</section>' +
      '<section class="invite band"><div class="wrap">' + bar('—', 'Contact', '<span class="muted">' + T('Bangkok') + '</span>') +
        '<div class="invite-in"><h2 class="display rv">' + esc(l(d.close)) + '</h2>' +
          '<p class="assure rv">' + esc(l(['Free consultation, no obligation. No plan or budget needed yet. You talk to the designer, and we reply within one working day.', 'ปรึกษาฟรี ไม่มีข้อผูกมัด ยังไม่มีแบบหรืองบชัดก็ทักได้ คุยกับผู้ออกแบบโดยตรง ตอบภายใน 1 วันทำการ'])) + '</p>' +
          '<div class="rv ld-end">' + main1 + alt1 + '<a class="mail lk" href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a></div>' +
          (C.line ? '<div class="rv qbox"><p class="meta">' + esc(l(['Or tap a first message to send on LINE', 'หรือแตะข้อความด้านล่าง ส่งทาง LINE ได้ทันที'])) + '</p>' + quickLinks() + '</div>' : '') +
          socialLinks('social meta rv') + '</div></div></section>';
  }

  /* --- privacy --- */
  function privacy() {
    return '<section class="top wrap">' + bar('—', 'Privacy Notice', '<span class="muted">' + T('Effective 13 October 2026') + '</span>') +
      '<div class="pv"><p class="lede">' + T(PV.intro || '') + '</p><ol>' + PV.items.map(function (x, i) { return '<li><span class="meta">' + nn(i + 1) + '</span><div><h2 class="h3">' + T(x.h) + '</h2><p>' + T(x.p) + '</p></div></li>'; }).join('') + '</ol></div></section>';
  }
  function missing() {
    return '<section class="top wrap" style="min-height:70svh">' + bar('—', 'Not found') + '<div class="p-title"><h1 class="display">' + T('This page does not exist.') + '</h1></div><a class="btn" href="#/work">' + T('Projects') + '</a></section>';
  }

  /* ---------- 6. router ---------- */
  var LEGACY = { index: '', about: 'studio', studio: 'studio', work: 'work', contact: 'contact', privacy: 'privacy' };
  var DESC = 'art. is an interior design studio in Bangkok: restaurants, bars, cafés and private residences.';
  function route() {
    var h = cur();
    if (h in LEGACY) h = LEGACY[h]; else if (/^p-/.test(h)) h = 'work/' + h.slice(2);
    var a = h.split('/').filter(Boolean);
    if (!a.length) return { name: 'home', nav: '#/', title: '', desc: DESC, html: home, init: initHome };
    if (a[0] === 'work' && a[1] && BY[a[1]]) { var p = BY[a[1]]; return { name: 'project', p: p, nav: '#/work', title: p.name + ' // ' + p.type, desc: p.name + ', ' + p.type.toLowerCase() + '. ' + p.line + ' ' + (p.matter || ''), html: function () { return project(p); }, init: initProject }; }
    if (a[0] === 'work' && !a[1]) return { name: 'work', nav: '#/work', title: 'Projects', desc: 'Projects by art.: restaurants, bars and music venues, cafés and residences.', html: work, init: initWork };
    if (a[0] === 'studio' && !a[1]) return { name: 'studio', nav: '#/studio', title: 'Studio', desc: 'art. is a Bangkok studio for architecture and interiors. Our name, six principles and process.', html: studio };
    if (a[0] === 'restaurant-design' && !a[1]) return { name: 'landing', nav: '', title: 'Restaurant design', desc: 'Restaurant and café design in Bangkok, designed to the budget you set. Every size of shop. Free budget estimate and consultation.', html: function () { return landing('restaurant'); }, init: initEst };
    if (a[0] === 'home-design' && !a[1]) return { name: 'landing', nav: '', title: 'Home design', desc: 'Home interior design in Bangkok by art.: plan, light, built-in furniture and 3D visualisation before you build.', html: function () { return landing('home'); } };
    if (a[0] === 'contact' && !a[1]) return { name: 'contact', nav: '#/contact', title: 'Contact', desc: 'Start a project with art. Tell us the site, the idea and the timing.', html: contact, init: initContact };
    if (a[0] === 'privacy' && !a[1]) return { name: 'privacy', title: 'Privacy Notice', desc: 'How Art Dot Studio collects and uses personal data under Thailand’s PDPA.', html: privacy };
    return { name: 'missing', title: 'Not found', desc: '', html: missing };
  }
  var current = null, first = true, viaLink = false, pos = {}, key = cur();
  function setMeta(sel, v) { var m = doc.querySelector(sel); if (m) m.setAttribute('content', v); }
  /* axonometric build-up: steps through structure, shell, fit-out, furnished while in view */
  function initSeq() {
    main.querySelectorAll('[data-seq]').forEach(function (f) {
      var fr = f.querySelectorAll('.seq-f'), bt = f.querySelectorAll('[data-step]'), i = 0, t = null, vis = false, held = false;
      function go(n) { i = n; fr.forEach(function (e, k) { e.classList.toggle('on', k === n); }); bt.forEach(function (b, k) { b.setAttribute('aria-pressed', k === n ? 'true' : 'false'); }); }
      function tick() { if (vis && !held && !doc.hidden) go((i + 1) % fr.length); }
      bt.forEach(function (b) { b.addEventListener('click', function () { held = true; go(+b.dataset.step); }); });
      if (!RM) t = setInterval(tick, 1900);
      var ob = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }, { threshold: .35 }) : null;
      if (ob) ob.observe(f); else vis = true;
      cleanup.push(function () { clearInterval(t); if (ob) ob.disconnect(); });
    });
  }
  function render(keepScroll) {
    cleanup.splice(0).forEach(function (fn) { fn(); });
    var r = current = route();
    doc.body.dataset.page = r.name;
    root.lang = LANG;
    main.innerHTML = r.html();
    doc.title = r.title ? t(r.title) + ' — art.' : 'art. — Interior design studio, Bangkok';
    setMeta('meta[name="description"]', r.desc); setMeta('meta[property="og:title"]', doc.title); setMeta('meta[property="og:description"]', r.desc);
    fixLinks(doc.body);
    if (PATH) { var u = location.origin + location.pathname; setMeta('meta[property="og:url"]', u); var cl = doc.querySelector('link[rel="canonical"]'); if (cl) cl.href = u; }
    hd.querySelectorAll('.nav a').forEach(function (a) { if ((a.dataset.r || a.getAttribute('href')) === r.nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var y0 = viaLink || first ? 0 : (pos[cur()] || 0);
    key = cur();
    if (!keepScroll) scrollTo(0, y0);
    if (r.init) r.init();
    initSeq();
    observe(); onScroll(); initEditorialMotion();
    track('page_view', { page_title: doc.title, page_location: location.href, page_path: location.pathname + location.search + (PATH ? '' : location.hash) });
    if (dock) { dockRefresh(); dock.classList.add('show'); }
    motionButton.textContent = root.classList.contains('motion-paused') ? (LANG==='th'?'หยุดภาพเคลื่อนไหวแล้ว':'Motion off') : (LANG==='th'?'หยุดภาพเคลื่อนไหว':'Pause motion');
  }
  function navigate() {
    setMenu(false);
    if (lb.open) lb.close();
    key = null;
    if (first || RM) { render(); first = false; viaLink = false; return; }
    main.classList.remove('is-entering'); main.classList.add('is-leaving');
    setTimeout(function () {
      render(); viaLink = false;
      main.classList.remove('is-leaving'); main.classList.add('is-entering');
      main.focus({ preventScroll: true });
    }, 210);
  }
  function setLang(l) {
    setMenu(false);
    LANG = l === 'th' ? 'th' : 'en';
    try { localStorage.setItem('artdot-lang', LANG); } catch (e) {}
    renderChrome(); fixLinks(hd); fixLinks(menu); fixLinks(ft); menu.inert = true;
  }

  function initEditorialMotion() {
    var section = main.querySelector('.motion-statement'), hero = main.querySelector('.hero-frame');
    if (RM) return;
    var pending=0;
    function update() {
      pending=0;
      if(root.classList.contains('motion-paused')) return;
      if(section) { var r=section.getBoundingClientRect(); if(r.bottom>0 && r.top<innerHeight) section.style.setProperty('--turn', ((innerHeight-r.top)/innerHeight*40)+'deg'); }
      if(hero) { var h=hero.getBoundingClientRect(); if(h.bottom>0 && h.top<innerHeight) hero.style.setProperty('--image-y', Math.max(-35,Math.min(35,-h.top*.09))+'px'); }
    }
    function scrollMotion(){if(!pending) pending=requestAnimationFrame(update);}
    addEventListener('scroll',scrollMotion,{passive:true}); update();
    cleanup.push(function(){removeEventListener('scroll',scrollMotion);cancelAnimationFrame(pending);});
  }
  var motionButton=doc.createElement('button');
  motionButton.className='motion-toggle meta'; motionButton.type='button';
  motionButton.setAttribute('aria-label','Pause automatic motion');motionButton.setAttribute('aria-pressed',String(RM));
  motionButton.textContent=RM?'Motion off':'Pause motion';
  if(RM) root.classList.add('motion-paused');
  motionButton.addEventListener('click',function(){
    var paused=root.classList.toggle('motion-paused');
    motionButton.textContent=paused?(LANG==='th'?'หยุดภาพเคลื่อนไหวแล้ว':'Motion off'):(LANG==='th'?'หยุดภาพเคลื่อนไหว':'Pause motion');motionButton.setAttribute('aria-pressed',String(paused));
    doc.dispatchEvent(new Event('motionchange'));
  });
  doc.body.appendChild(motionButton);

  /* floating contact: one quiet button on every page that opens the ways to reach us */
  var dock = doc.createElement('div'); dock.className = 'dock'; dock.setAttribute('data-open', 'false');
  /* floating LINE button on every page, always visible: one tap opens a chat with a greeting typed in
     (on a computer the QR dialog takes over, see lineQR) */
  var LINE_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 3C6.48 3 2 6.6 2 11.03c0 3.97 3.55 7.3 8.35 7.93.32.07.77.21.88.49.1.25.07.65.03.9l-.14.85c-.04.25-.2.98.86.53 1.06-.44 5.72-3.37 7.8-5.77C21.21 14.4 22 12.8 22 11.03 22 6.6 17.52 3 12 3zM8.1 13.4H6.1a.53.53 0 0 1-.53-.53V8.9a.53.53 0 1 1 1.06 0v3.44H8.1a.53.53 0 1 1 0 1.06zm2.06-.53a.53.53 0 1 1-1.06 0V8.9a.53.53 0 1 1 1.06 0v3.97zm4.78 0a.53.53 0 0 1-.95.32l-2.04-2.78v2.46a.53.53 0 1 1-1.06 0V8.9a.53.53 0 0 1 .95-.32l2.04 2.78V8.9a.53.53 0 1 1 1.06 0v3.97zm3.2-2.51a.53.53 0 1 1 0 1.06h-1.47v.92h1.47a.53.53 0 1 1 0 1.06h-2a.53.53 0 0 1-.53-.53V8.9c0-.29.24-.53.53-.53h2a.53.53 0 1 1 0 1.06h-1.47v.93h1.47z"/></svg>';
  function dockHTML() {
    var th = LANG === 'th';
    if (!C.line) return '';
    return '<a class="dock-b dock-line" href="' + esc(lineMsg(th ? 'สวัสดีครับ/ค่ะ สนใจปรึกษาออกแบบ (ปรึกษาฟรี)' : 'Hello, I would like a free design consultation.')) + '" target="_blank" rel="noopener" data-track="float_line">' + LINE_SVG + '<span>' + (th ? 'ทัก LINE ปรึกษาฟรี' : 'Chat on LINE') + '</span></a>';
  }
  function dockSet(o) { dock.setAttribute('data-open', String(o)); var b = dock.querySelector('.dock-b'); if (b) b.setAttribute('aria-expanded', String(o)); if (o) track('dock_open', { page_path: location.pathname }); }
  doc.addEventListener('click', function (e) { if (dock.getAttribute('data-open') === 'true' && !dock.contains(e.target)) dockSet(false); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') dockSet(false); });
  doc.body.appendChild(dock);
  function dockRefresh() { dock.innerHTML = dockHTML(); dockSet(false); }

  /* ---------- 7. motion ---------- */
  var io = ('IntersectionObserver' in window) && !RM ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -7% 0px', threshold: 0.06 }) : null;
  /* touch screens have no hover: the project card crossing the middle of the screen shows its colour */
  var live = !FINE && ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('live', e.isIntersecting); });
  }, { rootMargin: '-40% 0px -40% 0px' }) : null;
  function observe() {
    doc.querySelectorAll('.rv:not(.in),.rvi:not(.in)').forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
    if (live) { live.disconnect(); doc.querySelectorAll('.pcard').forEach(function (el) { live.observe(el); }); }
  }
  var lastY = 0, ticking = false;
  function onScroll() {
    var y = scrollY;
    hd.classList.toggle('is-solid', y > 8);
    var cover = main.querySelector('.hero-frame');
    hd.classList.toggle('over-hero', doc.body.dataset.page === 'home' && cover && y < cover.offsetHeight - hd.offsetHeight);
    var hide = y > 320 && y > lastY + 4 && !root.classList.contains('menu-open');
    if (hide) hd.classList.add('is-hidden'); else if (y < lastY - 4 || y < 320) hd.classList.remove('is-hidden');
    root.classList.toggle('hd-shown', !hd.classList.contains('is-hidden'));
    lastY = y; if (key !== null) pos[key] = y; ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);

  /* ---------- 8. lightbox ---------- */
  var lbI = 0, lbFrom = null;
  function lbShow(i) {
    var p = current && current.p; if (!p || !gallery.length) return;
    lbI = (i + gallery.length) % gallery.length;
    var k = gallery[lbI], d = dim(k), img = $('lbImg');
    img.width = d[0]; img.height = d[1]; img.alt = alt(p, k);
    img.srcset = srcset(k); img.sizes = '100vw'; img.src = 'img/t/' + k + '.jpg';
    $('lbCap').textContent = code(p) + ' // ' + p.name + ' // ' + t(info(p, k).cap || '');
    $('lbN').textContent = nn(lbI + 1) + ' / ' + nn(gallery.length);
  }
  lb.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lbx]'); if (!b) { if (e.target === lb || e.target.classList.contains('lb-stage')) lb.close(); return; }
    if (b.dataset.lbx === 'close') lb.close(); else lbShow(lbI + (b.dataset.lbx === 'prev' ? -1 : 1));
  });
  lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') lbShow(lbI + 1); else if (e.key === 'ArrowLeft') lbShow(lbI - 1); });
  lb.addEventListener('close', function () { doc.body.style.overflow = ''; if (lbFrom && doc.contains(lbFrom)) lbFrom.focus({ preventScroll: true }); });
  var sx = 0;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) lbShow(lbI + (dx < 0 ? 1 : -1)); }, { passive: true });

  /* ---------- global events ---------- */
  doc.addEventListener('click', function (e) {
    var z = e.target.closest('[data-lb]');
    if (z) { lbFrom = z; lbShow(+z.dataset.lb); if (lb.showModal) { lb.showModal(); doc.body.style.overflow = 'hidden'; } return; }
    if (e.target.closest('[data-lang]')) { setLang(LANG === 'th' ? 'en' : 'th'); render(true); return; }
    if (e.target.closest('#burger')) { setMenu(!root.classList.contains('menu-open')); return; }
    if (e.target.closest('[data-top]')) { e.preventDefault(); scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); return; }
    if (e.target.closest('a[href="#main"]')) { e.preventDefault(); main.focus(); main.scrollIntoView(); return; }
    if (PATH) {
      var pa = e.target.closest('a[data-r]');
      if (!pa || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || pa.target === '_blank') return;
      e.preventDefault(); setMenu(false);
      if (pa.getAttribute('href') === location.pathname || pa.getAttribute('href') === location.pathname + '/') { scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); return; }
      history.pushState(null, '', pa.getAttribute('href')); viaLink = true; navigate(); return;
    }
    var a = e.target.closest('a[href^="#/"]');
    if (a) { viaLink = true; if (a.getAttribute('href') === location.hash || (a.getAttribute('href') === '#/' && !location.hash)) { e.preventDefault(); setMenu(false); scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); viaLink = false; } }
  });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); $('burger').focus(); } });
  if (PATH) addEventListener('popstate', navigate); else addEventListener('hashchange', navigate);
  /* old #/ links (shared before the move to real URLs) land on the right page */
  if (PATH && /^#\//.test(location.hash)) history.replaceState(null, '', toPath(location.hash));

  /* ---------- start ---------- */
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  setLang(LANG);
  navigate();
})();
