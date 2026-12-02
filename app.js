/* March rabbit — v2.0 (vanilla, no dependencies) */
(function () {
  'use strict';

  /* ---------- mobile nav ---------- */
  var head = document.getElementById('site-head');
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('nav');

  function setNav(open) {
    head.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(!head.classList.contains('nav-open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && head.classList.contains('nav-open')) {
        setNav(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980) setNav(false);
    });
  }

  /* ---------- sticky header state ---------- */
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    if (Math.abs(y - lastY) > 4) {
      head.classList.toggle('is-scrolled', y > 12);
      lastY = y;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));

  function activate(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) {
        panel.hidden = !on;
        panel.classList.toggle('is-active', on);
      }
    });
    if (focus) tab.focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { activate(tab, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); activate(next, true); }
    });
  });

  /* ---------- FOOD / WELLNESS axis jumps ---------- */
  var jumpers = Array.prototype.slice.call(document.querySelectorAll('[data-open]'));
  jumpers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-open');
      var target = document.querySelector('.tab[data-tab="' + key + '"]');
      if (!target) return;
      activate(target, false);
      var menu = document.getElementById('menu');
      if (menu) menu.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ---------- reveal on scroll ---------- */
  var revealables = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealables.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- press archive hint ---------- */
  var press = document.querySelector('.press');
  if (press) {
    var hint = press.querySelector('.press-hint');
    press.addEventListener('toggle', function () {
      if (hint) hint.firstChild.nodeValue = press.open ? '접기' : '펼치기';
    });
  }

  /* ---------- year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- dynamic years since 2013 ---------- */
  var currentYear = new Date().getFullYear();
  // 2013년 5월 가로수길 1호점 시작: 2026년 기준 14년, 2027년 기준 15년 (currentYear - 2013 + 1)
  var yearsCount = currentYear - 2013 + 1;
  var yearEls = document.querySelectorAll('.dynamic-years');
  for (var i = 0; i < yearEls.length; i++) {
    yearEls[i].textContent = yearsCount + '년';
  }
})();
