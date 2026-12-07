/* Omar Nour: site script. Small on purpose: the pages work and read fine without it. */
(function () {
  var root = document.documentElement;

  /* Theme toggle (dark by default, choice remembered on this device) */
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('omar_nour_theme', next); } catch (e) { /* storage blocked */ }
    });
  }

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Calm reveal on scroll */
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 70 + 'ms';
      revealer.observe(el);
    });
  }

  /* Timeline: the gold line fills as the visitor scrolls through it */
  var ledger = document.querySelector('.ledger');
  var fill = ledger && ledger.querySelector('.fill');
  var ticking = false;
  function drawLine() {
    ticking = false;
    var r = ledger.getBoundingClientRect();
    var progress = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / r.height));
    fill.style.height = (progress * (r.height - 16)) + 'px';
  }
  if (fill && !reduce) {
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(drawLine); }
    }, { passive: true });
    drawLine();
  } else if (fill) {
    fill.style.height = 'calc(100% - 16px)';
  }

  /* Mobile action bar hides while the contact section is on screen */
  var bar = document.querySelector('.action-bar');
  var contact = document.getElementById('contact');
  if (bar && contact && 'IntersectionObserver' in window) {
    var barWatcher = new IntersectionObserver(function (entries) {
      bar.classList.toggle('hide', entries[0].isIntersecting);
    }, { threshold: 0.1 });
    barWatcher.observe(contact);
  }
})();
