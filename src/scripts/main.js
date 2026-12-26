
import gsap from 'gsap';

// ==========================================
// MAGLIA — HEADER E MENU MOBILE
// ==========================================

const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');

const closeMenu = () => {
  if (!header || !toggle || !mobileNav) return;

  header.classList.remove('menu-open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menu');
  mobileNav.inert = true;
};

if (header && toggle && mobileNav) {
  const updateHeader = () => {
    header.classList.toggle(
      'is-scrolled',
      window.scrollY > 24
    );
  };

  updateHeader();

  window.addEventListener('scroll', updateHeader, {
    passive: true
  });

  toggle.addEventListener('click', () => {
    const opening = !header.classList.contains('menu-open');

    header.classList.toggle('menu-open', opening);
    toggle.setAttribute('aria-expanded', String(opening));
    toggle.setAttribute(
      'aria-label',
      opening ? 'Fechar menu' : 'Abrir menu'
    );

    mobileNav.inert = !opening;
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', event => {
    if (
      event.key === 'Escape' &&
      header.classList.contains('menu-open')
    ) {
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener('click', event => {
    if (
      header.classList.contains('menu-open') &&
      !header.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.matchMedia('(min-width: 951px)')
    .addEventListener('change', event => {
      if (event.matches) closeMenu();
    });
}

// ==========================================
// MAGLIA — CARROSSEL DOS TRÊS PILARES
// ==========================================

const pillarsSection = document.querySelector('.pillars-section');

if (pillarsSection) {
  const cards = Array.from(
    pillarsSection.querySelectorAll('.pillar-card')
  );

  const dots = Array.from(
    pillarsSection.querySelectorAll('[data-pillar-go]')
  );

  const status = pillarsSection.querySelector('.pillars-status');

  const titles = cards.map(card =>
    card.querySelector('h3')?.textContent.trim() || ''
  );

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const animationDuration = reduceMotion ? 0 : 440;

  let current = 0;
  let animating = false;

  // Atualiza a posição visual de cada card.
  const render = () => {
    if (!cards.length) return;

    cards.forEach((card, index) => {
      let position = 'previous';

      if (index === current) {
        position = 'active';
      } else if (index === (current + 1) % cards.length) {
        position = 'next';
      }

      card.dataset.position = position;

      card.setAttribute(
        'aria-hidden',
        String(position !== 'active')
      );

      card.inert = position !== 'active';
    });

    dots.forEach((dot, index) => {
      if (index === current) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });

    if (status) {
      status.textContent =
        `${titles[current]} — ${current + 1} de ${cards.length}`;
    }
  };

  // Troca o card sem fazer o card oposto
  // atravessar toda a largura do carrossel.
  const showPillar = index => {
    if (!cards.length) return;

    const target = (
      index + cards.length
    ) % cards.length;

    if (target === current || animating) return;

    const step =
      target === (current + 1) % cards.length
        ? 1
        : -1;

    const wrappingIndex = step === 1
      ? (current + cards.length - 1) % cards.length
      : (current + 1) % cards.length;

    const wrappingCard = cards[wrappingIndex];

    wrappingCard.classList.add('is-teleporting');

    animating = true;
    current = target;

    render();

    window.setTimeout(() => {
      wrappingCard.classList.remove('is-teleporting');
      animating = false;
    }, animationDuration);
  };

  // Setas
  pillarsSection
    .querySelectorAll('[data-pillar-direction]')
    .forEach(button => {
      button.addEventListener('click', () => {
        const direction = Number(
          button.dataset.pillarDirection
        );

        showPillar(current + direction);
      });
    });

  // Indicadores
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      showPillar(Number(dot.dataset.pillarGo));
    });
  });

  // Seleção de card
  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      showPillar(index);
    });
  });

  render();
}

// GSAP disponível para as próximas seções.
export { gsap };
