/* =========================================================
   MAIN — loader, cursor, local time, init orchestration
   ========================================================= */

(function () {
  'use strict';

  // -------- Loader --------
  function initLoader() {
    const loader = document.getElementById('loader');
    const countEl = document.getElementById('loaderCount');
    const bar = loader ? loader.querySelector('.loader__bar span') : null;
    const hero = document.querySelector('.hero');
    if (!loader) return;

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 12 + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(finish, 250);
      }
      const pct = Math.min(100, Math.floor(progress));
      if (countEl) countEl.textContent = String(pct).padStart(2, '0');
      if (bar) bar.style.width = pct + '%';
    }, 90);

    function finish() {
      loader.classList.add('is-done');
      if (hero) hero.classList.add('is-loaded');
      setTimeout(() => {
        loader.remove();
      }, 900);
    }

    // Safety fallback
    window.addEventListener('load', () => {
      if (!loader.classList.contains('is-done')) {
        progress = 100;
        if (countEl) countEl.textContent = '100';
        if (bar) bar.style.width = '100%';
        setTimeout(finish, 400);
      }
    });
  }

  // -------- Custom cursor --------
  function initCursor() {
    const cursor = document.getElementById('cursor');
    const cursorText = document.getElementById('cursorText');
    if (!cursor || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let x = 0, y = 0, tx = 0, ty = 0;
    let isHover = false;

    function onMove(e) {
      tx = e.clientX;
      ty = e.clientY;
      if (!isHover) {
        cursor.classList.add('is-active');
        isHover = true;
      }
    }

    function raf() {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(raf);
    }

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-active');
      isHover = false;
    });
    document.addEventListener('mouseenter', () => {
      cursor.classList.add('is-active');
      isHover = true;
    });
    requestAnimationFrame(raf);

    // Hover states
    const hoverables = document.querySelectorAll('[data-cursor]');
    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        const type = el.dataset.cursor;
        if (type === 'cta') {
          cursor.classList.add('is-hover');
        } else if (type === 'view') {
          cursor.classList.add('is-text');
          if (cursorText) cursorText.textContent = 'View';
        } else {
          cursor.classList.add('is-hover');
        }
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-hover', 'is-text');
        if (cursorText) cursorText.textContent = '';
      });
    });
  }

  // -------- Local time display --------
  function initLocalTime() {
    const el = document.querySelector('.footer__loc');
    if (!el) return;
    function update() {
      const opts = { hour: '2-digit', minute: '2-digit', hour12: false, timeZoneName: 'short' };
      try {
        const time = new Intl.DateTimeFormat('en-GB', opts).format(new Date());
        const city = el.textContent.split('·')[0].trim();
        el.textContent = `${city} · ${time}`;
      } catch (e) {
        /* ignore */
      }
    }
    update();
    setInterval(update, 30000);
  }

  // -------- Boot --------
  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCursor();
    initLocalTime();
  });
})();
