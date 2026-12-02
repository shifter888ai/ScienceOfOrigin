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

// Logo 4: all manifestations remain bright; rare, independent dimming creates variation.
// Each dot chooses its own timing. There is no sequence or repeating cycle.
(() => {
  const mark = document.querySelector('.brand-mark');
  if (!mark || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const dots = [...mark.querySelectorAll('circle')];
  if (dots.length !== 8) return;

  dots.forEach(dot => {
    dot.style.transition = 'opacity 450ms ease-in-out';
    dot.style.opacity = '1';

    const scheduleNextChange = () => {
      const nextChange = 1200 + Math.random() * 4800;
      window.setTimeout(() => {
        // A brief, subtle dip; the dot always returns to full brightness.
        dot.style.opacity = '0.90';
        window.setTimeout(() => {
          dot.style.opacity = '1';
          scheduleNextChange();
        }, 500 + Math.random() * 500);
      }, nextChange);
    };

    scheduleNextChange();
  });
})();
