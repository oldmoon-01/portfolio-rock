/* =========================================================
   SCROLL — Lenis smooth scroll + parallax + sticky project
   ========================================================= */

(function () {
  'use strict';

  // -------- Lenis smooth scroll --------
  let lenis = null;

  function initLenis() {
    if (typeof Lenis === 'undefined') {
      console.warn('[scroll] Lenis not loaded — falling back to native scroll.');
      return;
    }
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Anchor links
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id && id.length > 1) {
          const target = document.querySelector(id);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -60, duration: 1.6 });
          }
        }
      });
    });

    // Update scroll position for any consumer
    lenis.on('scroll', (e) => {
      window.scrollY = e.scroll;
    });
  }

  // -------- Parallax (transform: translateY) --------
  function initParallax() {
    const items = document.querySelectorAll('[data-parallax]');
    if (!items.length) return;

    let ticking = false;

    function update() {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const vh = window.innerHeight;

      items.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.1;
        const rect = el.getBoundingClientRect();
        const elTop = rect.top + scrollY;
        const elCenter = elTop + rect.height / 2;
        const viewportCenter = scrollY + vh / 2;
        const distance = viewportCenter - elCenter;
        const translateY = distance * speed;
        el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      });

      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  // -------- Sticky project media switcher --------
  function initStickyProject() {
    const media = document.querySelector('.project__sticky-media');
    if (!media) return;
    const figures = media.querySelectorAll('figure');
    if (figures.length === 0) return;

    function update() {
      const rect = media.getBoundingClientRect();
      const total = media.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / total));
      const index = Math.min(figures.length - 1, Math.floor(progress * figures.length));

      figures.forEach((f, i) => {
        f.classList.toggle('is-active', i === index);
      });
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // -------- Nav background on scroll --------
  function initNavScroll() {
    const nav = document.getElementById('nav');
    if (!nav) return;
    function update() {
      const y = window.scrollY || document.documentElement.scrollTop;
      nav.classList.toggle('is-scrolled', y > 80);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // -------- Active nav link based on section --------
  function initActiveNav() {
    const links = document.querySelectorAll('.nav__link');
    const sections = ['#works', '#about', '#contact']
      .map((s) => document.querySelector(s))
      .filter(Boolean);
    if (!links.length || !sections.length) return;

    // Map section IDs to nav link hrefs (commercial is part of "Works")
    const alias = { commercial: 'works' };

    function update() {
      const y = window.scrollY + window.innerHeight / 3;
      let currentId = '';
      let currentAlias = '';
      sections.forEach((sec) => {
        if (sec.offsetTop <= y) {
          currentId = '#' + sec.id;
          currentAlias = alias[sec.id] || sec.id;
        }
      });
      links.forEach((l) => {
        const href = (l.getAttribute('href') || '').replace('#', '');
        l.classList.toggle('is-active', href === currentAlias);
      });
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // -------- Works list — preview image follow cursor --------
  function initWorksPreview() {
    const items = document.querySelectorAll('.works__item');
    if (!items.length || !window.matchMedia('(hover: hover)').matches) return;

    items.forEach((item) => {
      const preview = item.querySelector('.works__preview');
      if (!preview) return;

      item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const y = e.clientY - rect.top;
        preview.style.top = y + 'px';
      });
    });
  }

  // -------- Magnetic CTAs --------
  function initMagnetic() {
    const els = document.querySelectorAll('.nav__cta, .contact__email');
    if (!els.length || !window.matchMedia('(hover: hover)').matches) return;

    els.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  // -------- Boot --------
  document.addEventListener('DOMContentLoaded', () => {
    initLenis();
    initParallax();
    initStickyProject();
    initNavScroll();
    initActiveNav();
    initWorksPreview();
    initMagnetic();
  });
})();
