(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Thème clair / sombre
  function toggleTheme() {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  }
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    if (e.ctrlKey || e.metaKey || e.altKey || tag === 'input' || tag === 'textarea') return;
    if (e.key === 't' || e.key === 'T') toggleTheme();
  });

  // Menu mobile
  var nav = document.querySelector('.nav');
  var menuBtn = document.getElementById('menu-toggle');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // En-tête et barre de progression
  var header = document.querySelector('.header');
  var bar = document.querySelector('.progress span');
  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('is-scrolled', y > 8);
    bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Lien actif du menu
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });

  // Apparition au défilement + compteurs
  function countUp(el) {
    var end = parseInt(el.dataset.count, 10), t0 = null;
    if (reduce) { el.textContent = end; return; }
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1000, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      var siblings = el.parentElement ? el.parentElement.querySelectorAll(':scope > .reveal') : [];
      var idx = Array.prototype.indexOf.call(siblings, el);
      el.style.transitionDelay = (idx > 0 ? Math.min(idx, 5) * 70 : 0) + 'ms';
      el.classList.add('is-in');
      var c = el.querySelector('[data-count]');
      if (c) countUp(c);
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // Feuille de route animée de l'accueil
  var steps = document.querySelectorAll('.roadmap__steps li');
  var pct = document.querySelector('.roadmap__pct');
  var fill = document.querySelector('.roadmap__bar span');
  if (steps.length) {
    var i = 0;
    function render() {
      steps.forEach(function (li, k) {
        li.classList.toggle('is-done', k < i);
        li.classList.toggle('is-current', k === i);
      });
      var p = Math.round((i / steps.length) * 100);
      pct.textContent = p + ' %';
      fill.style.width = p + '%';
    }
    if (reduce) { i = steps.length; render(); }
    else {
      render();
      setInterval(function () { i = i >= steps.length ? 0 : i + 1; render(); }, 1400);
    }
  }

  // Copier l'adresse e-mail
  var toast = document.getElementById('toast');
  document.getElementById('copy-mail').addEventListener('click', function () {
    var mail = 'anicetdylan.ad@gmail.com';
    var done = function () {
      toast.textContent = 'Adresse copiée : ' + mail;
      toast.classList.add('is-visible');
      setTimeout(function () { toast.classList.remove('is-visible'); }, 2200);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(mail).then(done, done); else done();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
