document.querySelectorAll('.compare input[type="range"]').forEach(input => {
  const compare = input.closest('.compare');
  const update = () => compare.style.setProperty('--split', `${input.value}%`);
  input.addEventListener('input', update);
  update();
});
