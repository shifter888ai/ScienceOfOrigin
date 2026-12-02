(() => {
  const button = document.getElementById('back-to-top');
  if (button) {
    const update = () => { button.hidden = window.scrollY < 360; };
    window.addEventListener('scroll', update, { passive: true });
    update();
    button.addEventListener('click', () => {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      window.scrollTo({ top: 0, behavior });
    });
  }
})();

// Logo 4: each manifestation changes brightness independently.
// Every next change is selected afresh; there is no sequence or repeating cycle.
(() => {
  const mark = document.querySelector('.brand-mark');
  if (!mark || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const dots = [...mark.querySelectorAll('circle')];
  if (dots.length !== 8) return;

  dots.forEach(dot => {
    // Keep every dot visibly bright; randomness creates variation, not fading.
    dot.style.transition = 'opacity 1.1s ease-in-out';
    dot.style.opacity = (0.76 + Math.random() * 0.24).toFixed(2);

    const changeBrightness = () => {
      dot.style.opacity = (0.76 + Math.random() * 0.24).toFixed(2);
      const nextChange = 650 + Math.random() * 3000;
      window.setTimeout(changeBrightness, nextChange);
    };

    window.setTimeout(changeBrightness, 200 + Math.random() * 2600);
  });
})();
