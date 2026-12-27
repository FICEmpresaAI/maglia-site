import { useEffect } from 'react';

// Ports src/scripts/maglia.js, the SCRIPT 06 scroll-reveal block, and the
// hero-video ready-state script from index.html verbatim. maglia.js injects
// extra DOM nodes (carousel nav controls, a drag-cursor hint) as siblings of
// the elements it enhances; this hook tracks everything it creates/attaches
// so it can be torn down cleanly if Home ever unmounts.
export function useMagliaHomeEffects() {
  useEffect(() => {
    const cleanups = [];
    cleanups.push(setupTextAndMeshStagger());
    cleanups.push(setupGenericRevealObserver());
    cleanups.push(setupFixedCtaVisibility());
    cleanups.push(setupLaminaAccordion());
    cleanups.push(setupStaggeredRevealGroups());
    cleanups.push(setupTouchCarousels());
    cleanups.push(setupHeroVideoReadyState());
    return () => cleanups.forEach((fn) => fn && fn());
  }, []);
}

function q(selector, root = document) {
  return [...root.querySelectorAll(selector)];
}

function setupTextAndMeshStagger() {
  // Split ".n4-frase h2 > span" text into one <span class="pl"> per word, each
  // carrying a --i stagger index, matching maglia.js. Guarded so it only runs
  // once even if this effect were ever re-invoked against the same DOM.
  q('.n4-frase h2 > span').forEach((el, n) => {
    if (el.dataset.magliaSplit) return;
    el.dataset.magliaSplit = 'true';
    el.innerHTML = el.textContent
      .trim()
      .split(' ')
      .map((word) => `<span class="pl"><span style="--i:${n}">${word}</span></span>`)
      .join(' ');
  });

  q('.n4-malha').forEach((mesh) => {
    q('path', mesh).forEach((path, i) => {
      path.setAttribute('pathLength', '1');
      path.style.setProperty('--i', i);
    });
  });

  q('.n4-p > .pillar-art').forEach((art) => {
    [...art.children].forEach((child, i) => child.style.setProperty('--i', i));
  });
}

function setupGenericRevealObserver() {
  if (!('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('js4');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('on');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
  );

  q('.n4-frase,.n4-met ol,.n4-p,.n4 [data-a]').forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}

function setupFixedCtaVisibility() {
  const observers = [];

  q('.n4-fix').forEach((fixedCta) => {
    const visible = new Set();
    const targets = q('.hero,#contato,footer,.n4-cta,.n4-duv');

    const apply = () => {
      const show = !visible.size;
      fixedCta.classList.toggle('v', show);
      fixedCta.inert = !show;
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      apply();
    });

    targets.forEach((target) => observer.observe(target));
    observers.push(observer);
  });

  return () => observers.forEach((observer) => observer.disconnect());
}

function setupLaminaAccordion() {
  const elementListeners = [];

  q('.n4-lom').forEach((wrapper) => {
    const items = [...wrapper.children];
    let hoverTimer;

    const open = (item, force) => {
      const already = item.classList.contains('ab');
      if (already && !force) return;
      items.forEach((candidate) => {
        const shouldOpen = candidate === item && !(already && innerWidth <= 1080);
        candidate.classList.toggle('ab', shouldOpen);
        candidate.querySelector('button').setAttribute('aria-expanded', shouldOpen);
      });
    };

    items.forEach((item) => {
      const button = item.querySelector('button');
      const onClick = () => open(item, true);
      const onPointerEnter = (event) => {
        if (event.pointerType === 'mouse' && innerWidth > 1080) {
          hoverTimer = setTimeout(() => open(item), 170);
        }
      };
      const onPointerLeave = () => clearTimeout(hoverTimer);

      button.onclick = onClick;
      item.addEventListener('pointerenter', onPointerEnter);
      item.addEventListener('pointerleave', onPointerLeave);
      elementListeners.push([item, 'pointerenter', onPointerEnter], [item, 'pointerleave', onPointerLeave]);
    });
  });

  return () => elementListeners.forEach(([el, type, fn]) => el.removeEventListener(type, fn));
}

function setupStaggeredRevealGroups() {
  // SCRIPT 06 — ANIMAÇÕES ORIGINAIS. Only the team/FAQ groups currently match
  // anything in the live markup; the journey/about/pillars/contact groups are
  // kept for fidelity with the original script even though they no-op today.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const groups = [
    { selector: '.care-journey-heading', delay: 0 },
    { selector: '.care-journey-card', delay: 65, stagger: true },
    { selector: '.about-intro-heading', delay: 0 },
    { selector: '.about-intro-content p', delay: 120 },
    { selector: '.pillars-heading', delay: 0 },
    { selector: '.team-header', delay: 0 },
    { selector: '.team-person', delay: 130, stagger: true },
    { selector: '.faq-heading', delay: 0 },
    { selector: '.faq-item', delay: 65, stagger: true },
    { selector: '.contact-information', delay: 0 },
    { selector: '.contact-form-panel', delay: 130 },
  ];

  const elements = [];
  groups.forEach((group) => {
    document.querySelectorAll(group.selector).forEach((element, index) => {
      if (element.closest('.journey-section') || element.closest('.services-showcase')) return;
      const delay = group.stagger ? Math.min(index * group.delay, 260) : group.delay;
      element.style.setProperty('--reveal-delay', `${delay}ms`);
      elements.push(element);
    });
  });

  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        currentObserver.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
  );

  elements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight * 0.94) return;
    element.classList.add('maglia-scroll-reveal');
    observer.observe(element);
  });

  return () => observer.disconnect();
}

function arrowIconSvg(path) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
}

function setupTouchCarousels() {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const createdNodes = [];
  const windowListeners = [];

  q('.ofv-steps').forEach((el) => el.classList.add('n4-car'));

  q('.n4-car').forEach((carousel) => {
    const count = carousel.children.length;
    const nav = document.createElement('div');
    nav.className = 'n4-nav';
    nav.innerHTML = `<i><b></b></i><span aria-live="polite"></span><button type="button" aria-label="Anterior">${arrowIconSvg('M19 12H5M11 6l-6 6 6 6')}</button><button type="button" aria-label="Próximo">${arrowIconSvg('M5 12h14M13 6l6 6-6 6')}</button>`;
    carousel.after(nav);
    createdNodes.push(nav);

    const [prevBtn, nextBtn] = nav.querySelectorAll('button');
    const counter = nav.querySelector('span');
    const bar = nav.querySelector('b');
    let k = 0;

    const step = () => carousel.children[1].offsetLeft - carousel.children[0].offsetLeft;
    const update = () => {
      const atEnd = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 4;
      k = atEnd && carousel.scrollLeft > 4 ? count - 1 : Math.min(count - 1, Math.round(carousel.scrollLeft / (step() || 1)));
      counter.textContent = `${k + 1} de ${count}`;
      bar.style.transform = `scaleX(${(k + 1) / count})`;
      prevBtn.disabled = k === 0;
      nextBtn.disabled = k === count - 1;
    };
    const goTo = (j) => carousel.scrollTo({ left: j * step(), behavior: calmo ? 'auto' : 'smooth' });

    const onPrevClick = () => goTo(k - 1);
    const onNextClick = () => goTo(k + 1);
    const onScroll = () => requestAnimationFrame(update);
    const onWindowResize = update;

    prevBtn.onclick = onPrevClick;
    nextBtn.onclick = onNextClick;
    carousel.addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onWindowResize);
    windowListeners.push(['resize', onWindowResize]);
    update();

    if (carousel.classList.contains('n4-arr')) {
      const hint = document.createElement('p');
      hint.className = 'n4-dica';
      hint.innerHTML = arrowIconSvg('M1 12h22M17 6l6 6-6 6') + 'Arraste para o lado';
      nav.prepend(hint);

      const mobileHint = hint.cloneNode(true);
      mobileHint.classList.add('mb');
      carousel.before(mobileHint);
      createdNodes.push(mobileHint);

      let startX = 0;
      let startLeft = 0;
      let dragging = 0;
      let moved = 0;
      let idleTimer;

      const cursor = document.createElement('div');
      cursor.className = 'n4-cur';
      cursor.textContent = 'Arraste';
      cursor.setAttribute('aria-hidden', 'true');
      document.body.append(cursor);
      createdNodes.push(cursor);

      if (matchMedia('(hover:hover) and (pointer:fine)').matches) carousel.classList.add('cc');

      const onPointerMoveHint = (event) => {
        if (event.pointerType === 'mouse' && !moved) {
          cursor.classList.add('v');
          clearTimeout(idleTimer);
          idleTimer = setTimeout(() => {
            if (!dragging) cursor.classList.remove('v');
          }, 800);
          cursor.style.transform = `translate(${event.clientX}px,${event.clientY}px)`;
        }
      };
      const onPointerLeaveHint = () => cursor.classList.remove('v');
      const onWindowScrollHideCursor = () => {
        if (!dragging) cursor.classList.remove('v');
      };
      const onPointerDown = (event) => {
        if (event.pointerType !== 'mouse' || event.button) return;
        dragging = 1;
        startX = event.clientX;
        startLeft = carousel.scrollLeft;
        carousel.classList.add('pega');
        cursor.classList.add('p');
        event.preventDefault();
        carousel.focus({ preventScroll: true });
      };
      const onWindowPointerMove = (event) => {
        if (dragging) {
          carousel.scrollLeft = startLeft - (event.clientX - startX);
          cursor.style.transform = `translate(${event.clientX}px,${event.clientY}px)`;
        }
      };
      const release = () => {
        if (!dragging) return;
        dragging = 0;
        if (Math.abs(carousel.scrollLeft - startLeft) > 40) moved = 1;
        cursor.classList.remove('p', 'v');
        goTo(Math.round(carousel.scrollLeft / step()));
        setTimeout(() => carousel.classList.remove('pega'), 450);
      };
      const onKeydown = (event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          goTo(k + 1);
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          goTo(Math.max(0, k - 1));
        }
      };

      carousel.addEventListener('pointermove', onPointerMoveHint);
      carousel.addEventListener('pointerleave', onPointerLeaveHint);
      addEventListener('scroll', onWindowScrollHideCursor, { passive: true });
      windowListeners.push(['scroll', onWindowScrollHideCursor]);
      carousel.addEventListener('pointerdown', onPointerDown);
      addEventListener('pointermove', onWindowPointerMove);
      windowListeners.push(['pointermove', onWindowPointerMove]);
      addEventListener('pointerup', release);
      windowListeners.push(['pointerup', release]);
      addEventListener('blur', release);
      windowListeners.push(['blur', release]);
      carousel.addEventListener('keydown', onKeydown);
    }

    if (carousel.classList.contains('ofv-steps') || carousel.classList.contains('n4-quatro')) {
      const mobileRevealObserver = new IntersectionObserver(
        (entries, obs) => {
          if (entries[0].isIntersecting && innerWidth <= 760) {
            [...carousel.children].forEach((child) => child.classList.add('on', 'is-in'));
            obs.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      mobileRevealObserver.observe(carousel);
    }
  });

  return () => {
    windowListeners.forEach(([type, fn]) => removeEventListener(type, fn));
    createdNodes.forEach((node) => node.remove());
  };
}

function setupHeroVideoReadyState() {
  const video = document.querySelector('.hero > .maglia-hero-video');
  if (!video) return;

  const ready = () => video.classList.add('is-ready');
  const fallback = () => video.classList.remove('is-ready');

  video.addEventListener('playing', ready);
  video.addEventListener('error', fallback);
  video.addEventListener('stalled', fallback);
  const source = video.querySelector('source');
  source?.addEventListener('error', fallback);

  const attempt = video.play();
  if (attempt && typeof attempt.catch === 'function') attempt.catch(fallback);

  return () => {
    video.removeEventListener('playing', ready);
    video.removeEventListener('error', fallback);
    video.removeEventListener('stalled', fallback);
    source?.removeEventListener('error', fallback);
  };
}
