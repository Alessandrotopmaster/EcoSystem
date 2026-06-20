/* =========================================================
   ECOSYSTEM — Interações
   - Menu mobile
   - Header com fundo ao rolar
   - Scroll reveal (IntersectionObserver)
   - Contadores animados das estatísticas
   - Geração das janelas iluminadas do skyline
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Ano no rodapé ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Menu mobile ---------- */
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navToggle.classList.toggle('is-active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        navToggle.classList.remove('is-active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Header com fundo ao rolar ---------- */
  const header = document.getElementById('header');
  const onScroll = () => {
    if (!header) return;
    header.style.boxShadow = window.scrollY > 12
      ? '0 8px 24px rgba(0,0,0,0.35)'
      : 'none';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.about-card, .feature-card, .ladder-step, .testimonial-card, .faq-item, .section-title, .section-lead'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -10% 0px' });

    revealTargets.forEach(el => observer.observe(el));

    // Fallback de segurança: garante que nada fique invisível
    // permanentemente caso o observer não dispare (ex: elemento
    // já visível na carga da página antes do JS rodar).
    window.requestAnimationFrame(() => {
      revealTargets.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('is-visible');
        }
      });
    });
  } else {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Contadores animados ---------- */
  const statNumbers = document.querySelectorAll('.stat-number');

  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString('pt-BR');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => statObserver.observe(el));
  } else {
    statNumbers.forEach(el => {
      el.textContent = (parseInt(el.dataset.count, 10) || 0).toLocaleString('pt-BR');
    });
  }

  /* ---------- Janelas iluminadas do skyline (gerado por JS) ---------- */
  const windowGrid = document.querySelector('.window-grid');
  if (windowGrid) {
    const colors = ['#ffd23f', '#ff7a1a', '#e8321a', '#ffb800'];
    const fragment = document.createDocumentFragment();
    const total = 140;

    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      const size = Math.random() * 2 + 2;
      dot.style.position = 'absolute';
      dot.style.left = Math.random() * 100 + '%';
      dot.style.bottom = Math.random() * 85 + '%';
      dot.style.width = size + 'px';
      dot.style.height = size + 'px';
      dot.style.borderRadius = '1px';
      dot.style.background = colors[Math.floor(Math.random() * colors.length)];
      dot.style.opacity = (Math.random() * 0.5 + 0.3).toFixed(2);
      dot.style.boxShadow = `0 0 ${Math.round(size * 2)}px currentColor`;
      dot.style.animation = `flicker ${(Math.random() * 4 + 3).toFixed(1)}s infinite ease-in-out`;
      dot.style.animationDelay = (Math.random() * 4).toFixed(1) + 's';
      fragment.appendChild(dot);
    }

    windowGrid.style.position = 'relative';
    windowGrid.appendChild(fragment);
  }

});
