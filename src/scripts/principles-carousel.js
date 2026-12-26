// Carrossel de princípios da Maglia — V38.
// Os três primeiros textos, exceto Independência, são propostas iniciais para revisão.
const principleData = [
  {
    title: 'Independência',
    description: 'Sem vínculos financeiros ocultos com prestadores. Critérios e eventuais conflitos são declarados.'
  },
  {
    title: 'Transparência',
    description: 'Informações, possibilidades e limites apresentados com clareza para apoiar decisões conscientes.'
  },
  {
    title: 'Continuidade',
    description: 'Acompanhamento organizado, atenção às transições e registro dos próximos passos.'
  },
  {
    title: 'Respeito',
    description: 'Decisões construídas com escuta, consentimento e atenção à singularidade de cada contexto.'
  }
];

const stage = document.querySelector('.principles-section');
if (stage) {
  const cards = [...stage.querySelectorAll('.principles-slide')];
  const counter = stage.querySelector('#principle-current');
  const arrows = [...stage.querySelectorAll('.principles-arrow')];
  let active = 0;
  const format = n => String(n + 1).padStart(2,'0');

  function paint(index) {
    active = (index + principleData.length) % principleData.length;
    cards.forEach(card => {
      const pos = card.dataset.principlePosition;
      const offset = pos === 'previous' ? -1 : pos === 'next' ? 1 : 0;
      const which = (active + offset + principleData.length) % principleData.length;
      const principle = principleData[which];
      card.querySelector('.principles-number').textContent = format(which);
      card.querySelector('h3').textContent = principle.title;
      card.querySelector('p').textContent = principle.description;
      card.setAttribute('aria-hidden',pos !== 'active' ? 'true' : 'false');
    });
    counter.textContent = format(active);
  }
  arrows.forEach(button => {
    button.addEventListener('click',()=>paint(active + Number(button.dataset.principleDirection)));
  });
  paint(0);
}
