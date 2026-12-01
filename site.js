(function () {
  var hd = document.querySelector('.site-header');
  var t = document.querySelector('.menu-toggle'), m = document.getElementById('mobile-nav');
  var BASE = 'Gereja Katolik Roh Kudus Surabaya';
  var views = { 'romo-dan-diakon': 'romo', 'sejarah': 'sejarah' };
  var titles = { romo: 'Romo dan Diakon', sejarah: 'Sejarah' };
  var first = true;

  function closeMenu() { m.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); t.setAttribute('aria-label', 'Buka menu'); }
  t.addEventListener('click', function () {
    var open = m.classList.toggle('open');
    t.setAttribute('aria-expanded', open);
    t.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  });
  m.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });

  function tint() {
    var el = document.elementFromPoint(window.innerWidth / 2, hd.offsetHeight + 1);
    var sec = el && el.closest('section, footer');
    var col = sec ? getComputedStyle(sec).backgroundColor : '';
    if (!col || col === 'rgba(0, 0, 0, 0)') col = getComputedStyle(document.body).backgroundColor;
    var c = col.match(/\d+/g);
    hd.style.backgroundColor = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',0.78)';
    hd.classList.toggle('scrolled', window.scrollY > 8);
  }

  function route() {
    var h = decodeURIComponent(location.hash.slice(1));
    var name = views[h] || 'home';
    document.querySelectorAll('[data-view]').forEach(function (v) { v.hidden = v.getAttribute('data-view') !== name; });
    document.querySelectorAll('[data-route]').forEach(function (a) {
      var on = (name === 'home' && a.getAttribute('data-route') === 'beranda') || views[a.getAttribute('data-route')] === name;
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    document.title = name === 'home' ? BASE : titles[name] + ' | ' + BASE;
    var target = name === 'home' && h ? document.getElementById(h) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    if (!first && name !== 'home') { var hh = document.querySelector('[data-view="' + name + '"] h1'); if (hh) hh.focus({ preventScroll: true }); }
    first = false;
    closeMenu();
    tint();
  }

  window.addEventListener('hashchange', route);
  window.addEventListener('scroll', tint, { passive: true });
  window.addEventListener('resize', tint);
  route();

  // Animasi masuk saat digulir: hanya fade dan geser kecil; mati bila pengguna memilih kurangi gerakan.
  (function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    var sel = '.hero-copy > *, .page-title, .prose p, .romo-card, .sch-group, .bank, .kol-qris, .contact-grid > div, .tl-card, .tl-head';
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll(sel).forEach(function (el) {
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(i, 5) * 70 + 'ms';
      el.classList.add('reveal');
      io.observe(el);
    });
  })();
})();
