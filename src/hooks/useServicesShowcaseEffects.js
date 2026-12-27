import { useEffect } from 'react';

// Ports SCRIPT 03 (services gallery expand/collapse), AJUSTE 19, and the
// mobile adjustments script from index.html verbatim. Both AJUSTE 19 and the
// mobile adjustments script also contain a `.pillars-carousel`/`.pillars-stage`
// block inherited from an earlier carousel-based pillars design; that markup
// no longer exists on the page (pillars are a static grid today), so those
// blocks are harmless no-ops kept here for fidelity with the original script.
export function useServicesShowcaseEffects() {
  useEffect(() => {
    const cleanups = [];

    cleanups.push(setupGalleryExpandCollapse());
    cleanups.push(setupPillarsCarouselLegacy());
    cleanups.push(setupServicesHeightFit());
    cleanups.push(setupMobileAdjustments());

    return () => cleanups.forEach((fn) => fn && fn());
  }, []);
}

function setupGalleryExpandCollapse() {
  const gallery = document.getElementById('services-gallery');
  const cursor = document.getElementById('service-hover-close');
  if (!gallery) return;

  const panels = Array.from(gallery.querySelectorAll('.service-panel'));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  let active = -1;
  let busy = false;
  let closeTimer;
  let restoreTimer;
  let revealTimer;

  function hideCursor() {
    cursor?.classList.remove('is-visible');
  }

  function clearTimers() {
    clearTimeout(closeTimer);
    clearTimeout(restoreTimer);
    clearTimeout(revealTimer);
  }

  function render() {
    const expanded = active !== -1;
    gallery.classList.toggle('is-expanded', expanded);

    panels.forEach((panel, index) => {
      const current = index === active;
      const cover = panel.querySelector('.service-panel-cover');
      const detail = panel.querySelector('.service-panel-detail');

      panel.classList.toggle('is-active', current);
      cover.setAttribute('aria-expanded', String(current));
      cover.tabIndex = expanded ? -1 : 0;
      detail.setAttribute('aria-hidden', String(!current));
      detail.inert = !current;
    });

    hideCursor();
  }

  function open(index) {
    if (busy) return;
    active = index;
    render();
  }

  function close() {
    if (active === -1 || busy) return;
    busy = true;
    clearTimers();
    hideCursor();

    const previous = active;
    gallery.classList.add('is-closing');

    closeTimer = setTimeout(() => {
      gallery.classList.add('is-restoring');
      active = -1;
      render();
      gallery.classList.remove('is-closing');

      restoreTimer = setTimeout(() => {
        gallery.classList.add('is-revealing');

        revealTimer = setTimeout(() => {
          gallery.classList.remove('is-restoring', 'is-revealing');
          busy = false;
          panels[previous].querySelector('.service-panel-cover').focus({ preventScroll: true });
        }, reduced.matches ? 0 : 550);
      }, reduced.matches ? 0 : 1150);
    }, reduced.matches ? 0 : 300);
  }

  function navigate(direction) {
    if (active === -1 || busy) return;
    active = (active + direction + panels.length) % panels.length;
    render();
    panels[active].querySelector('.service-detail-back').focus({ preventScroll: true });
  }

  const panelListeners = [];
  panels.forEach((panel, index) => {
    const detail = panel.querySelector('.service-panel-detail');
    const cover = panel.querySelector('.service-panel-cover');
    const closeBtn = detail.querySelector('[data-service-close]');
    const prevBtn = detail.querySelector('[data-service-prev]');
    const nextBtn = detail.querySelector('[data-service-next]');

    const onCoverClick = () => open(index);
    const onCloseClick = close;
    const onPrevClick = () => navigate(-1);
    const onNextClick = () => navigate(1);
    const onDetailClick = (event) => {
      if (event.target === detail && !busy) close();
    };

    cover.addEventListener('click', onCoverClick);
    closeBtn.addEventListener('click', onCloseClick);
    prevBtn.addEventListener('click', onPrevClick);
    nextBtn.addEventListener('click', onNextClick);
    detail.addEventListener('click', onDetailClick);

    panelListeners.push(
      [cover, 'click', onCoverClick],
      [closeBtn, 'click', onCloseClick],
      [prevBtn, 'click', onPrevClick],
      [nextBtn, 'click', onNextClick],
      [detail, 'click', onDetailClick]
    );
  });

  const onPointerMove = (event) => {
    if (active === -1 || busy || event.pointerType !== 'mouse') {
      hideCursor();
      return;
    }
    const detail = panels[active].querySelector('.service-panel-detail');
    if (event.target !== detail) {
      hideCursor();
      return;
    }
    if (cursor) {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.add('is-visible');
    }
  };
  const onPointerLeave = hideCursor;
  const onKeydown = (event) => {
    if (event.key === 'Escape') close();
  };

  gallery.addEventListener('pointermove', onPointerMove);
  gallery.addEventListener('pointerleave', onPointerLeave);
  document.addEventListener('keydown', onKeydown);

  render();

  return () => {
    clearTimers();
    panelListeners.forEach(([el, type, fn]) => el.removeEventListener(type, fn));
    gallery.removeEventListener('pointermove', onPointerMove);
    gallery.removeEventListener('pointerleave', onPointerLeave);
    document.removeEventListener('keydown', onKeydown);
  };
}

function setupPillarsCarouselLegacy() {
  const root = document.querySelector('.pillars-carousel');
  const stage = root?.querySelector('.pillars-stage');
  const cards = [...(stage?.querySelectorAll('.pillar-card') || [])];
  const dots = [...(root?.querySelectorAll('[data-pillar-go]') || [])];
  const names = ['Personalização', 'Continuidade', 'Independência', 'Integração'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = reduced ? 0 : 620;
  const n = cards.length;
  let current = 0;
  let moving = false;
  let settleTimer = null;

  if (!root || !stage || !n) return;

  function step() {
    const width = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(root).getPropertyValue('--maglia-pillar-gap')) || 230;
    return width + gap;
  }
  function put(card, units, animate) {
    card.style.setProperty('transition', animate ? `transform ${duration}ms cubic-bezier(.22,1,.36,1)` : 'none', 'important');
    card.style.setProperty('left', '50%', 'important');
    card.style.setProperty('transform', `translate3d(calc(-50% + ${units * step()}px),0,0)`, 'important');
  }
  function positionsFor(index) {
    const positions = Array(n).fill(2);
    positions[index] = 0;
    positions[(index + 1) % n] = 1;
    positions[(index - 1 + n) % n] = -1;
    return positions;
  }
  function updateUI() {
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
    const status = root.querySelector('.pillars-status');
    if (status) status.textContent = `${names[current] || ''} — ${current + 1} de ${n}`;
    root.querySelectorAll('[data-pillar-direction]').forEach((button) => { button.disabled = false; });
  }
  function settle() {
    const positions = positionsFor(current);
    cards.forEach((card, i) => {
      const units = positions[i];
      const slot = units === 0 ? 'center' : units === -1 ? 'left' : units === 1 ? 'right' : 'far';
      card.dataset.magliaSlot = slot;
      card.dataset.position = slot === 'center' ? 'active' : slot === 'left' ? 'previous' : slot === 'right' ? 'next' : 'hidden';
      card.setAttribute('aria-hidden', String(units !== 0));
      card.inert = units === 2;
      put(card, units, false);
    });
    updateUI();
    void stage.offsetWidth;
    cards.forEach((card) => card.style.setProperty('transition', `transform ${duration}ms cubic-bezier(.22,1,.36,1)`, 'important'));
  }
  function move(direction) {
    if (moving || n < 2) return;
    direction = direction > 0 ? 1 : -1;
    moving = true;
    clearTimeout(settleTimer);
    const original = positionsFor(current);
    const nextIndex = (current + direction + n) % n;
    const initial = original.map((units) => (direction < 0 && units === 2 ? -2 : units));
    cards.forEach((card, i) => put(card, initial[i], false));
    void stage.offsetWidth;
    cards.forEach((card, i) => {
      card.dataset.magliaSlot = 'moving';
      card.style.setProperty('pointer-events', 'none', 'important');
      put(card, initial[i] - direction, true);
    });
    current = nextIndex;
    updateUI();
    settleTimer = setTimeout(() => {
      settle();
      moving = false;
    }, duration + 25);
  }

  const onRootClick = (e) => {
    const arrow = e.target.closest('[data-pillar-direction]');
    const dot = e.target.closest('[data-pillar-go]');
    const card = e.target.closest('.pillar-card');
    if (!arrow && !dot && !card) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (arrow) move(Number(arrow.dataset.pillarDirection));
    else if (card && !moving) {
      const index = cards.indexOf(card);
      if (index === (current + 1) % n) move(1);
      else if (index === (current - 1 + n) % n) move(-1);
    } else if (dot && !moving) {
      const target = Number(dot.dataset.pillarGo);
      if (target === current || !Number.isInteger(target) || target < 0 || target >= n) return;
      const clockwise = (target - current + n) % n;
      const counterclockwise = (current - target + n) % n;
      move(clockwise <= counterclockwise ? 1 : -1);
    }
  };
  root.addEventListener('click', onRootClick, true);

  let resizeFrame = 0;
  const onResize = () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => { if (!moving) settle(); });
  };
  addEventListener('resize', onResize);
  document.fonts?.ready.then(() => { if (!moving) settle(); });
  settle();

  return () => {
    clearTimeout(settleTimer);
    cancelAnimationFrame(resizeFrame);
    root.removeEventListener('click', onRootClick, true);
    removeEventListener('resize', onResize);
  };
}

function setupServicesHeightFit() {
  const gallery = document.getElementById('services-gallery');
  if (!gallery) return;
  const panels = [...gallery.querySelectorAll('.service-panel')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lastKey = '';
  let token = 0;
  let fitTimer = 0;
  let revealTimer = 0;

  function defaultHeight() {
    const before = gallery.style.height;
    gallery.style.removeProperty('height');
    const height = gallery.getBoundingClientRect().height;
    gallery.style.height = before;
    return height;
  }
  let baseHeight = defaultHeight();

  function checkState() {
    const activeIndex = panels.findIndex((p) => p.classList.contains('is-active'));
    const open = gallery.classList.contains('is-expanded') && activeIndex >= 0 && !gallery.classList.contains('is-closing') && !gallery.classList.contains('is-restoring');
    const key = open ? String(activeIndex) : 'closed';
    if (key === lastKey) return;
    lastKey = key;
    token++;
    const run = token;
    clearTimeout(fitTimer);
    clearTimeout(revealTimer);
    gallery.classList.remove('is-service-ready');
    if (!open) {
      gallery.style.removeProperty('height');
      return;
    }
    const previous = gallery.style.height;
    if (!previous) baseHeight = defaultHeight();
    const panel = panels[activeIndex];
    const checkWidth = () => {
      if (run !== token) return;
      if (panel.getBoundingClientRect().width < gallery.clientWidth * 0.94) {
        fitTimer = setTimeout(checkWidth, 55);
        return;
      }
      const detail = panel.querySelector('.service-panel-detail');
      const body = detail?.querySelector('.service-detail-body');
      if (!detail || !body) return;
      const style = getComputedStyle(detail);
      const paddingTop = parseFloat(style.paddingTop) || 0;
      const paddingBottom = parseFloat(style.paddingBottom) || 0;
      const required = Math.ceil(body.scrollHeight + paddingTop + paddingBottom + 10);
      const target = Math.max(baseHeight, required);
      const currentHeight = gallery.getBoundingClientRect().height;
      gallery.style.height = target + 'px';
      const heightChanged = Math.abs(currentHeight - target) > 3;
      revealTimer = setTimeout(() => {
        if (run === token) gallery.classList.add('is-service-ready');
      }, reduced ? 0 : heightChanged ? 760 : 170);
    };
    fitTimer = setTimeout(checkWidth, reduced ? 0 : 40);
  }

  const observer = new MutationObserver(checkState);
  observer.observe(gallery, { attributes: true, attributeFilter: ['class'] });
  panels.forEach((p) => observer.observe(p, { attributes: true, attributeFilter: ['class'] }));

  const onResize = () => {
    baseHeight = defaultHeight();
    if (lastKey !== 'closed') {
      lastKey = '';
      checkState();
    }
  };
  addEventListener('resize', onResize);
  document.fonts?.ready.then(() => {
    if (lastKey !== 'closed') { lastKey = ''; checkState(); }
  });
  checkState();

  return () => {
    clearTimeout(fitTimer);
    clearTimeout(revealTimer);
    observer.disconnect();
    removeEventListener('resize', onResize);
  };
}

function setupMobileAdjustments() {
  const mobile = window.matchMedia('(max-width: 700px)');

  const stage = document.querySelector('.pillars-stage');
  const carousel = document.querySelector('.pillars-carousel');
  let startX = 0;
  let startY = 0;
  let tracking = false;
  let suppressTap = false;
  const legacyCleanups = [];

  if (stage && carousel) {
    const onTouchStart = (e) => {
      if (!mobile.matches || e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    };
    const onTouchEnd = (e) => {
      if (!tracking || !mobile.matches || !e.changedTouches.length) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 38 || Math.abs(dx) <= Math.abs(dy) * 1.15) return;
      suppressTap = true;
      const button = carousel.querySelector(dx < 0 ? '[data-pillar-direction="1"]' : '[data-pillar-direction="-1"]');
      button?.click();
      window.setTimeout(() => { suppressTap = false; }, 500);
    };
    const onDocClick = (e) => {
      if (!suppressTap || !mobile.matches || !e.target.closest('.pillars-stage')) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    stage.addEventListener('touchstart', onTouchStart, { passive: true });
    stage.addEventListener('touchend', onTouchEnd, { passive: true });
    document.addEventListener('click', onDocClick, true);
    legacyCleanups.push(
      () => stage.removeEventListener('touchstart', onTouchStart),
      () => stage.removeEventListener('touchend', onTouchEnd),
      () => document.removeEventListener('click', onDocClick, true)
    );
  }

  const gallery = document.getElementById('services-gallery');
  if (!gallery) return () => legacyCleanups.forEach((fn) => fn());

  const panels = [...gallery.querySelectorAll('.service-panel')];
  let raf = 0;

  function updateHeights() {
    if (!mobile.matches) {
      panels.forEach((p) => p.style.removeProperty('--maglia-mobile-open-height'));
      return;
    }
    panels.forEach((panel) => {
      const detail = panel.querySelector('.service-panel-detail');
      const body = panel.querySelector('.service-detail-body');
      if (!detail || !body) return;
      const css = getComputedStyle(detail);
      const top = parseFloat(css.paddingTop) || 0;
      const bottom = parseFloat(css.paddingBottom) || 0;
      const needed = Math.ceil(body.scrollHeight + top + bottom + 18);
      panel.style.setProperty('--maglia-mobile-open-height', Math.max(360, needed) + 'px');
    });
  }
  function schedule() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(updateHeights);
  }

  const observer = new MutationObserver(schedule);
  observer.observe(gallery, { attributes: true, attributeFilter: ['class'] });
  panels.forEach((p) => observer.observe(p, { attributes: true, attributeFilter: ['class'] }));
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  document.fonts?.ready.then(schedule);
  schedule();

  return () => {
    cancelAnimationFrame(raf);
    observer.disconnect();
    window.removeEventListener('resize', schedule);
    window.removeEventListener('load', schedule);
    legacyCleanups.forEach((fn) => fn());
  };
}
