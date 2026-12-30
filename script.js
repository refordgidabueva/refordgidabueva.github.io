// Highlight one discipline across the CV entries and the career graph.
const buttons = document.querySelectorAll('.filter button');

buttons.forEach(button => button.addEventListener('click', () => {
  const strand = button.dataset.strand;
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  document.querySelectorAll('.entry').forEach(entry =>
    entry.classList.toggle('dim', strand !== '' && !entry.dataset.s.split(' ').includes(strand)));
  document.querySelectorAll('.graph .strand').forEach(path =>
    path.classList.toggle('dim', strand !== '' && !path.classList.contains(strand)));
}));

// A graph link must never land on a dimmed entry.
document.querySelectorAll('.node').forEach(node =>
  node.addEventListener('click', () => buttons[0].click()));

document.querySelector('.print').addEventListener('click', () => window.print());
document.getElementById('year').textContent = new Date().getFullYear();
