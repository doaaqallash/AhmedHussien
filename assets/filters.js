const filters = document.querySelector('.filters');
const cards = document.querySelectorAll('.reel-card');
const buttons = filters.querySelectorAll('button');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;
  const category = selected.dataset.filter;
  buttons.forEach((button) => button.setAttribute('aria-pressed', String(button === selected)));
  cards.forEach((card) => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  });
});
