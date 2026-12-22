document.querySelectorAll('.compare input').forEach(input => {
  const compare = input.closest('.compare');
  const update = () => compare.style.setProperty('--split', `${input.value}%`);
  input.addEventListener('input', update);
  update();
});

const trust = document.querySelector('.trust');
const workstation = document.querySelector('.hero-shot');
if (trust && workstation) trust.insertAdjacentElement('afterend', workstation);
