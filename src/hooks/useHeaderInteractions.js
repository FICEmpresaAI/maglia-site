import { useEffect } from 'react';

// Ports main.js (mobile nav toggle, header scroll class, legacy pillars
// carousel), the inline header-maglia-js tail script (.t-rol scroll class),
// and SCRIPT 01 (desktop services popover, mobile services submenu,
// data-open-service, data-professional-link) from index.html verbatim.
export function useHeaderInteractions() {
  useEffect(() => {
    const cleanups = [
      setupMobileNavAndScroll(),
      setupTRolScrollClass(),
      setupPillarsSectionCarouselLegacy(),
      setupServicesPopover(),
    ];
    return () => cleanups.forEach((fn) => fn && fn());
  }, []);
}

function setupMobileNavAndScroll() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!header || !toggle || !mobileNav) return;

  const closeMenu = () => {
    header.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
    mobileNav.inert = true;
  };

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const onToggleClick = () => {
    const opening = !header.classList.contains('menu-open');
    header.classList.toggle('menu-open', opening);
    toggle.setAttribute('aria-expanded', String(opening));
    toggle.setAttribute('aria-label', opening ? 'Fechar menu' : 'Abrir menu');
    mobileNav.inert = !opening;
  };
  toggle.addEventListener('click', onToggleClick);

  const navLinks = Array.from(mobileNav.querySelectorAll('a'));
  navLinks.forEach((link) => link.addEventListener('click', closeMenu));

  const onKeydown = (event) => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      closeMenu();
      toggle.focus();
    }
  };
  document.addEventListener('keydown', onKeydown);

  const onDocClick = (event) => {
    if (header.classList.contains('menu-open') && !header.contains(event.target)) {
      closeMenu();
    }
  };
  document.addEventListener('click', onDocClick);

  const desktopQuery = window.matchMedia('(min-width: 951px)');
  const onDesktopChange = (event) => {
    if (event.matches) closeMenu();
  };
  desktopQuery.addEventListener('change', onDesktopChange);

  return () => {
    window.removeEventListener('scroll', updateHeader);
    toggle.removeEventListener('click', onToggleClick);
    navLinks.forEach((link) => link.removeEventListener('click', closeMenu));
    document.removeEventListener('keydown', onKeydown);
    document.removeEventListener('click', onDocClick);
    desktopQuery.removeEventListener('change', onDesktopChange);
  };
}

function setupTRolScrollClass() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('t-rol', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  return () => removeEventListener('scroll', onScroll);
}

function setupPillarsSectionCarouselLegacy() {
  const pillarsSection = document.querySelector('.pillars-section');
  if (!pillarsSection) return;

  const cards = Array.from(pillarsSection.querySelectorAll('.pillar-card'));
  const dots = Array.from(pillarsSection.querySelectorAll('[data-pillar-go]'));
  const status = pillarsSection.querySelector('.pillars-status');
  const titles = cards.map((card) => card.querySelector('h3')?.textContent.trim() || '');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animationDuration = reduceMotion ? 0 : 440;

  let current = 0;
  let animating = false;

  const render = () => {
    if (!cards.length) return;
    cards.forEach((card, index) => {
      let position = 'previous';
      if (index === current) position = 'active';
      else if (index === (current + 1) % cards.length) position = 'next';
      card.dataset.position = position;
      card.setAttribute('aria-hidden', String(position !== 'active'));
      card.inert = position !== 'active';
    });
    dots.forEach((dot, index) => {
      if (index === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (status) status.textContent = `${titles[current]} — ${current + 1} de ${cards.length}`;
  };

  const showPillar = (index) => {
    if (!cards.length) return;
    const target = (index + cards.length) % cards.length;
    if (target === current || animating) return;
    const step = target === (current + 1) % cards.length ? 1 : -1;
    const wrappingIndex = step === 1 ? (current + cards.length - 1) % cards.length : (current + 1) % cards.length;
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

  const arrowButtons = Array.from(pillarsSection.querySelectorAll('[data-pillar-direction]'));
  const arrowHandlers = arrowButtons.map((button) => {
    const handler = () => showPillar(current + Number(button.dataset.pillarDirection));
    button.addEventListener('click', handler);
    return [button, handler];
  });

  const dotHandlers = dots.map((dot) => {
    const handler = () => showPillar(Number(dot.dataset.pillarGo));
    dot.addEventListener('click', handler);
    return [dot, handler];
  });

  const cardHandlers = cards.map((card, index) => {
    const handler = () => showPillar(index);
    card.addEventListener('click', handler);
    return [card, handler];
  });

  render();

  return () => {
    arrowHandlers.forEach(([el, fn]) => el.removeEventListener('click', fn));
    dotHandlers.forEach(([el, fn]) => el.removeEventListener('click', fn));
    cardHandlers.forEach(([el, fn]) => el.removeEventListener('click', fn));
  };
}

function setupServicesPopover() {
  const trigger = document.getElementById('header-services-trigger');
  const popover = document.getElementById('maglia-services-popover');
  const header = document.querySelector('.site-header');
  const mobileTrigger = document.getElementById('mobile-services-trigger');
  const mobileSubmenu = document.getElementById('mobile-services-submenu');
  const mobileNav = document.getElementById('mobile-navigation');
  if (!trigger || !popover) return;

  let closeTimer = null;
  let isOpen = false;

  function positionPopover() {
    const triggerRect = trigger.getBoundingClientRect();
    const headerRect = header.getBoundingClientRect();
    const width = Math.min(420, window.innerWidth - 32);
    const center = triggerRect.left + triggerRect.width / 2;
    const left = Math.max(16, Math.min(center - width / 2, window.innerWidth - width - 16));
    popover.style.width = `${width}px`;
    popover.style.left = `${left}px`;
    popover.style.top = `${Math.round(headerRect.bottom)}px`;
  }

  function cancelClose() {
    if (closeTimer !== null) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function setOpen(open) {
    cancelClose();
    isOpen = open;
    if (open) positionPopover();
    popover.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    popover.inert = !open;
  }

  function delayedClose() {
    cancelClose();
    closeTimer = setTimeout(() => setOpen(false), 140);
  }

  function setMobileServices(open) {
    if (!mobileTrigger || !mobileSubmenu) return;
    mobileSubmenu.classList.toggle('is-open', open);
    mobileTrigger.setAttribute('aria-expanded', String(open));
    mobileSubmenu.inert = !open;
  }

  const onTriggerEnter = () => {
    if (window.matchMedia('(hover: hover)').matches) setOpen(true);
  };
  const onTriggerLeave = delayedClose;
  const onPopoverEnter = cancelClose;
  const onPopoverLeave = delayedClose;
  const onTriggerClick = (event) => {
    event.stopPropagation();
    setOpen(!isOpen);
  };
  const onTriggerFocus = () => setOpen(true);
  const onPopoverFocusIn = cancelClose;
  const onPopoverFocusOut = (event) => {
    if (!popover.contains(event.relatedTarget) && event.relatedTarget !== trigger) {
      delayedClose();
    }
  };
  const onDocPointerDown = (event) => {
    if (!trigger.contains(event.target) && !popover.contains(event.target)) {
      setOpen(false);
    }
  };
  const onMobileTriggerClick = () => {
    setMobileServices(!mobileSubmenu.classList.contains('is-open'));
  };
  const onKeydown = (event) => {
    if (event.key !== 'Escape') return;
    if (isOpen) {
      setOpen(false);
      trigger.focus();
    }
    setMobileServices(false);
  };
  const onResize = () => {
    if (isOpen) positionPopover();
  };
  const onScroll = () => {
    if (isOpen) setOpen(false);
  };

  trigger.addEventListener('mouseenter', onTriggerEnter);
  trigger.addEventListener('mouseleave', onTriggerLeave);
  popover.addEventListener('mouseenter', onPopoverEnter);
  popover.addEventListener('mouseleave', onPopoverLeave);
  trigger.addEventListener('click', onTriggerClick);
  trigger.addEventListener('focus', onTriggerFocus);
  popover.addEventListener('focusin', onPopoverFocusIn);
  popover.addEventListener('focusout', onPopoverFocusOut);
  document.addEventListener('pointerdown', onDocPointerDown);
  mobileTrigger?.addEventListener('click', onMobileTriggerClick);
  document.addEventListener('keydown', onKeydown);
  window.addEventListener('resize', onResize);
  window.addEventListener('scroll', onScroll, { passive: true });

  let mobileNavObserver;
  if (mobileNav) {
    mobileNavObserver = new MutationObserver(() => {
      if (mobileNav.inert) setMobileServices(false);
    });
    mobileNavObserver.observe(mobileNav, { attributes: true, attributeFilter: ['inert', 'class'] });
  }

  const mobileSubmenuLinks = Array.from(mobileSubmenu?.querySelectorAll('a') || []);
  const onMobileLinkClick = () => setMobileServices(false);
  mobileSubmenuLinks.forEach((link) => link.addEventListener('click', onMobileLinkClick));

  const popoverLinks = Array.from(popover.querySelectorAll('a'));
  const onPopoverLinkClick = () => setOpen(false);
  popoverLinks.forEach((link) => link.addEventListener('click', onPopoverLinkClick));

  const openServiceLinks = Array.from(document.querySelectorAll('[data-open-service]'));
  const onOpenServiceClick = (link) => () => {
    const index = Number(link.dataset.openService);
    setOpen(false);
    setMobileServices(false);
    setTimeout(() => {
      const target = document.querySelector(`.service-panel-cover[data-service-open="${index}"]`);
      target?.click();
    }, 400);
  };
  const openServiceHandlers = openServiceLinks.map((link) => {
    const handler = onOpenServiceClick(link);
    link.addEventListener('click', handler);
    return [link, handler];
  });

  const professionalLinks = Array.from(document.querySelectorAll('[data-professional-link]'));
  const onProfessionalLinkClick = () => {
    const profile = document.getElementById('contact-profile');
    if (profile) profile.value = 'Profissional ou parceiro';
  };
  professionalLinks.forEach((link) => link.addEventListener('click', onProfessionalLinkClick));

  setOpen(false);
  setMobileServices(false);

  return () => {
    clearTimeout(closeTimer);
    trigger.removeEventListener('mouseenter', onTriggerEnter);
    trigger.removeEventListener('mouseleave', onTriggerLeave);
    popover.removeEventListener('mouseenter', onPopoverEnter);
    popover.removeEventListener('mouseleave', onPopoverLeave);
    trigger.removeEventListener('click', onTriggerClick);
    trigger.removeEventListener('focus', onTriggerFocus);
    popover.removeEventListener('focusin', onPopoverFocusIn);
    popover.removeEventListener('focusout', onPopoverFocusOut);
    document.removeEventListener('pointerdown', onDocPointerDown);
    mobileTrigger?.removeEventListener('click', onMobileTriggerClick);
    document.removeEventListener('keydown', onKeydown);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('scroll', onScroll);
    mobileNavObserver?.disconnect();
    mobileSubmenuLinks.forEach((link) => link.removeEventListener('click', onMobileLinkClick));
    popoverLinks.forEach((link) => link.removeEventListener('click', onPopoverLinkClick));
    openServiceHandlers.forEach(([link, handler]) => link.removeEventListener('click', handler));
    professionalLinks.forEach((link) => link.removeEventListener('click', onProfessionalLinkClick));
  };
}
