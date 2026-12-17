/* =========================================================
   Sinpain – Centro de Controle da Dor (Passos/MG)
   Animações de leque, header, reveal e acordeão de tratamentos
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Header ao rolar
  const header = document.getElementById('site-header');
  const heroFan = document.getElementById('hero-fan');

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 36);

    // Leve abertura do leque no Hero ao rolar
    if (heroFan && !prefersReduced && y < 700) {
      const spread = Math.min(18, y * 0.032);
      heroFan.style.gap = `${14 + spread}px`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Menu mobile / drawer
  const menuBtn = document.getElementById('menu-btn');
  const drawer = document.getElementById('drawer-menu');
  if (menuBtn && drawer) {
    const toggle = (force) => {
      const open = typeof force === 'boolean' ? force : !drawer.classList.contains('is-open');
      menuBtn.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('is-open', open);
    };
    menuBtn.addEventListener('click', () => toggle());
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
  }

  // 3. Cascata de entrada no Hero + leque de 5 cards
  const heroStaggers = document.querySelectorAll('.hero-stagger');
  heroStaggers.forEach((el, idx) => {
    if (prefersReduced) {
      el.classList.add('is-visible');
    } else {
      setTimeout(() => el.classList.add('is-visible'), 80 + idx * 90);
    }
  });

  const fanCards = document.querySelectorAll('.fan-card');
  fanCards.forEach((card, idx) => {
    if (prefersReduced) {
      card.classList.add('is-visible');
    } else {
      // Sai do centro (pos 3) para as pontas
      const order = [2, 1, 3, 0, 4];
      const rank = order.indexOf(idx);
      setTimeout(() => card.classList.add('is-visible'), 220 + (rank >= 0 ? rank : idx) * 90);
    }
  });

  // 4. Reveal on scroll (Sobre, Benefícios, Acordeão)
  const reveals = document.querySelectorAll('.reveal, .cards-stack');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => obs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // 5. Acordeão de Nossos Tratamentos
  const items = document.querySelectorAll('.accordion-item');
  items.forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      items.forEach(other => {
        other.classList.remove('is-open');
        const t = other.querySelector('.accordion-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 6. Cards encolhidos que abrem no hover (ou clique/toque)
  const hoverDeck = document.getElementById('hover-deck');
  if (hoverDeck) {
    const cards = hoverDeck.querySelectorAll('.split-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const isOpen = hoverDeck.classList.contains('is-open');
        const wasActive = card.classList.contains('is-active');
        cards.forEach(c => c.classList.remove('is-active'));
        if (isOpen && wasActive) {
          hoverDeck.classList.remove('is-open');
        } else {
          hoverDeck.classList.add('is-open');
          card.classList.add('is-active');
        }
      });
    });
  }
});