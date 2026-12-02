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

// Logo 4: all eight manifestations stay fully bright.
// Random dots briefly gain a subtle white glow; none are ever dimmed.
(() => {
  const mark = document.querySelector('.brand-mark');
  if (!mark || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const dots = [...mark.querySelectorAll('circle')];
  if (dots.length !== 8) return;

  dots.forEach(dot => {
    dot.style.opacity = '1';
    dot.style.filter = 'none';
    dot.style.transition = 'filter 500ms ease-in-out';

    const scheduleNextGlow = () => {
      window.setTimeout(() => {
        dot.style.filter = 'drop-shadow(0 0 2px rgba(255,255,255,0.9)) drop-shadow(0 0 5px rgba(255,255,255,0.55))';
        window.setTimeout(() => {
          dot.style.filter = 'none';
          scheduleNextGlow();
        }, 450 + Math.random() * 450);
      }, 700 + Math.random() * 5200);
    };

    scheduleNextGlow();
  });
})();
