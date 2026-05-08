// =========================================================
// tiesuGo · Personal Site
// Theme toggle + reveal animations + typed effect + menu
// =========================================================

(function () {
  'use strict';

  const root = document.documentElement;
  const THEME_KEY = 'tiesugo-theme';

  // ---- Theme ---------------------------------------------
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }

  function initTheme() {
    let theme;
    try { theme = localStorage.getItem(THEME_KEY); } catch (_) {}
    if (!theme) {
      const prefersLight = window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: light)').matches;
      theme = prefersLight ? 'light' : 'dark';
    }
    applyTheme(theme);
  }

  function toggleTheme() {
    const current = root.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  initTheme();

  // ---- DOM ready -----------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    // Theme toggle
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // Mobile menu
    const menuBtn = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav__links');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', function () {
        const open = navLinks.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
      navLinks.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          navLinks.classList.remove('is-open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Year in footer
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    // Reveal on scroll
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    // Typewriter effect
    const typed = document.getElementById('typed');
    if (typed) {
      const words = ['开发者', '设计师', '极客', '终身学习者', 'Builder'];
      let wi = 0, ci = 0, deleting = false;
      function tick() {
        const word = words[wi];
        if (!deleting) {
          ci++;
          typed.textContent = word.slice(0, ci);
          if (ci === word.length) {
            deleting = true;
            return setTimeout(tick, 1400);
          }
        } else {
          ci--;
          typed.textContent = word.slice(0, ci);
          if (ci === 0) {
            deleting = false;
            wi = (wi + 1) % words.length;
          }
        }
        setTimeout(tick, deleting ? 55 : 110);
      }
      setTimeout(tick, 800);
    }

    // Subtle parallax on the code card
    const codeCard = document.querySelector('.code-card');
    if (codeCard && window.matchMedia('(pointer: fine)').matches) {
      const hero = document.querySelector('.hero__inner');
      hero.addEventListener('mousemove', function (e) {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        codeCard.style.transform =
          'perspective(1200px) rotateY(' + (-8 + x * 10) + 'deg) rotateX(' + (4 - y * 10) + 'deg)';
      });
      hero.addEventListener('mouseleave', function () {
        codeCard.style.transform = '';
      });
    }
  });
})();
