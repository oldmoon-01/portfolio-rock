/* =========================================================
   REVEAL — IntersectionObserver for text/image reveal
   ========================================================= */

(function () {
  'use strict';

  function initRevealOnScroll() {
    // Generic reveal-line / reveal-word / fade-in
    const items = document.querySelectorAll(
      '.reveal-line, .reveal-word, .fade-in, .scale-in, .slide-left, .slide-right, [data-reveal], .project__image'
    );
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -5% 0px',
      }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initManifestoWords() {
    // Stagger reveal-word per word with a small delay
    const groups = document.querySelectorAll('.manifesto__text, .studio__title');
    if (!groups.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const words = entry.target.querySelectorAll('.reveal-word, .reveal-line');
            words.forEach((w, i) => {
              setTimeout(() => w.classList.add('is-revealed'), i * 60);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    );

    groups.forEach((g) => observer.observe(g));
  }

  function initProjectTitles() {
    // Reveal each project/collection title line on enter (staggered)
    const titles = document.querySelectorAll('.project__title, .collection__title, .commercial__title');
    if (!titles.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const lines = entry.target.querySelectorAll('.reveal-line__inner');
            lines.forEach((l, i) => {
              const parent = l.parentElement;
              if (parent) parent.classList.add('is-revealed');
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    );

    titles.forEach((t) => observer.observe(t));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initRevealOnScroll();
    initManifestoWords();
    initProjectTitles();
  });
})();
