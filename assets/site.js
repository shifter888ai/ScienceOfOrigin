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

// Logo 4: remove one randomly selected manifestation instantly per event.
// Removed dots stay absent until the full ring has disappeared; then the mark
// re-forms and a new random cycle begins. No dimming, fading, or fixed order.
(() => {
  const mark = document.querySelector('.brand-mark');
  if (!mark || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const dots = [...mark.querySelectorAll('circle')];
  if (dots.length !== 8) return;

  const remaining = [...dots];
  dots.forEach(dot => {
    dot.style.opacity = '1';
    dot.style.visibility = 'visible';
    dot.style.transition = 'none';
  });

  const disappearOne = () => {
    if (remaining.length === 0) {
      // Restore the complete mark only after all eight dots have disappeared.
      dots.forEach(dot => { dot.style.visibility = 'visible'; });
      remaining.push(...dots);
      window.setTimeout(disappearOne, 1400 + Math.random() * 2200);
      return;
    }

    const index = Math.floor(Math.random() * remaining.length);
    const [dot] = remaining.splice(index, 1);
    dot.style.visibility = 'hidden';

    // The next disappearance happens after a fresh, random pause.
    window.setTimeout(disappearOne, 450 + Math.random() * 1250);
  };

  window.setTimeout(disappearOne, 900 + Math.random() * 1800);
})();
