// Mantém um princípio aberto por vez, com o primeiro aberto ao carregar.
const group = document.querySelector('.principles-accordion-items');
if (group) {
  const rows = Array.from(group.querySelectorAll('details.principle-row'));
  rows.forEach(row => row.addEventListener('toggle', () => {
    if (row.open) rows.forEach(other => { if (other !== row) other.open = false; });
  }));
}
