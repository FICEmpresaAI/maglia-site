/* Maglia — Alternativa 03: acordeão acessível e fotografia sincronizada */
const root = document.querySelector('#maglia-services-accordion');
const imageRoot = document.querySelector('.services-accordion-visual');
const imageLabel = document.querySelector('#services-accordion-image-label');
if (root && imageRoot) {
  const labels = {
    family: '01 — ORIENTAÇÃO FAMILIAR',
    plan: '02 — PLANEJAMENTO ESTRATÉGICO',
    concierge: '03 — CONCIERGE EM SAÚDE MENTAL'
  };
  const items = [...root.querySelectorAll('.services-accordion-item')];
  function selectService(service) {
    for (const item of items) {
      const open = item.dataset.service === service;
      item.classList.toggle('is-open', open);
      item.querySelector('button').setAttribute('aria-expanded', String(open));
      item.querySelector('.services-accordion-panel').inert = !open;
    }
    for (const image of imageRoot.querySelectorAll('.services-accordion-image')) {
      image.classList.toggle('is-active', image.dataset.serviceImage === service);
    }
    if (imageLabel) imageLabel.textContent = labels[service] || '';
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-service-trigger]');
    if (button) selectService(button.dataset.serviceTrigger);
  });
  selectService('family');
}


/* V28 · Independent expandable cards (services alternative 02). */
const magliaFeatureCards = document.querySelector('.services-cards-alt');
if (magliaFeatureCards) {
  magliaFeatureCards.addEventListener('click', (event) => {
    const toggle = event.target.closest('.services-feature-toggle');
    if (!toggle || !magliaFeatureCards.contains(toggle)) return;
    const card = toggle.closest('.services-feature-card');
    const panel = card.querySelector('.services-feature-expand-panel');
    const expanded = !card.classList.contains('is-expanded');
    card.classList.toggle('is-expanded', expanded);
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.setAttribute('aria-label', `${expanded ? 'Recolher' : 'Expandir'} detalhes de ${card.querySelector('h3').textContent.trim()}`);
    toggle.querySelector('.services-feature-toggle-label').textContent = expanded ? 'Recolher detalhes' : 'Ver detalhes';
    panel.inert = !expanded;
  });
}
