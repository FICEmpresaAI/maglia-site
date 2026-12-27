import { useEffect } from 'react';

export function useFaqAccordion() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.faq-item'));
    if (!items.length) return;

    function toggle(index) {
      items.forEach((item, i) => {
        const open = i === index;
        item.classList.toggle('is-open', open);
        const button = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        button.setAttribute('aria-expanded', String(open));
        answer.setAttribute('aria-hidden', String(!open));
        answer.inert = !open;
      });
    }

    const handlers = items.map((item, index) => {
      const button = item.querySelector('.faq-question');
      const handler = () => toggle(item.classList.contains('is-open') ? -1 : index);
      button.addEventListener('click', handler);
      return [button, handler];
    });

    toggle(0);

    return () => {
      handlers.forEach(([button, handler]) => button.removeEventListener('click', handler));
    };
  }, []);
}
