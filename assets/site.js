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

// Logo 4: one randomly selected manifestation disappears instantly at a time.
// It returns before another dot can disappear; there is no fixed sequence or loop.
(() => {
  const mark = document.querySelector('.brand-mark');
  if (!mark || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const dots = [...mark.querySelectorAll('circle')];
  if (dots.length !== 8) return;

  dots.forEach(dot => {
    dot.style.opacity = '1';
    dot.style.visibility = 'visible';
    dot.style.transition = 'none';
  });

  let previousIndex = -1;
  const disappearOne = () => {
    let index = Math.floor(Math.random() * dots.length);
    if (dots.length > 1) {
      while (index === previousIndex) index = Math.floor(Math.random() * dots.length);
    }
    previousIndex = index;

    const dot = dots[index];
    dot.style.visibility = 'hidden';

    // A brief, randomly varied absence, followed by a fully visible dot.
    window.setTimeout(() => {
      dot.style.visibility = 'visible';
      window.setTimeout(disappearOne, 250 + Math.random() * 1800);
    }, 250 + Math.random() * 650);
  };

  window.setTimeout(disappearOne, 500 + Math.random() * 1800);
})();
