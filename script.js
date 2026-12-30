// Opening a plot widens it and narrows its neighbours. The animation is all CSS.
const plots = [...document.querySelectorAll('.plot.can')];
const all = document.querySelector('.all');

function set(plot, open) {
  plot.classList.toggle('open', open);
  plot.querySelector('h3 button').setAttribute('aria-expanded', String(open));
}

function everyPlot(open) {
  all.setAttribute('aria-pressed', String(open));
  all.textContent = open ? 'Close every plot' : 'Open every plot';
}

plots.forEach(plot => plot.addEventListener('click', event => {
  // Let people select text and follow links inside an open plot.
  if (event.target.closest('a, .fold') || String(getSelection())) return;
  const open = !plot.classList.contains('open');
  if (open && all.getAttribute('aria-pressed') === 'false') {
    plot.parentElement.querySelectorAll('.open').forEach(other => set(other, false));
  }
  set(plot, open);
  if (!plots.some(p => p.classList.contains('open'))) everyPlot(false);
}));

all.addEventListener('click', () => {
  const open = all.getAttribute('aria-pressed') === 'false';
  plots.forEach(plot => set(plot, open));
  everyPlot(open);
});

document.querySelector('.print').addEventListener('click', () => print());
document.getElementById('year').textContent = new Date().getFullYear();
