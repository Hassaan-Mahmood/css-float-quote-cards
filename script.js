const container = document.getElementById('cards');
const status = document.getElementById('status');
container.addEventListener('click', (event) => {
  const card = event.target.closest('.quote-card');
  if (!card) return;
  document.querySelectorAll('.quote-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  status.textContent = 'Selected quote by ' + card.querySelector('.author').textContent.replace('— ', '') + '.';
  console.log('Selected:', card.querySelector('blockquote').textContent);
});
document.getElementById('shuffle-btn').addEventListener('click', () => {
  const cards = Array.from(container.children);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  cards.forEach(card => container.appendChild(card));
  status.textContent = 'Quotes shuffled.';
  console.log('Quote order shuffled.');
});
