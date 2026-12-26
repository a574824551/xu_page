(() => {
  if (!Element.prototype.animate) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const animations = new Map();

  function stop(row) {
    animations.get(row)?.cancel();
    animations.delete(row);
  }
  motion.addEventListener('change', () => {
    if (motion.matches) for (const row of animations.keys()) stop(row);
  });

  for (const scope of document.querySelectorAll('.interior-talks [data-filter-scope]')) {
    const controls = scope.querySelector('.filters');
    const rows = Array.from(scope.querySelectorAll('.record-row'));
    let positions;

    // Read the positions before archive.js applies the selected filter.
    controls.addEventListener('click', event => {
      const button = event.target.closest('button[data-filter]');
      positions = null;
      if (motion.matches || !button || button.getAttribute('aria-pressed') === 'true') return;
      positions = new Map(rows.filter(row => !row.hidden).map(row => [row, row.getBoundingClientRect().top]));
      for (const row of rows) stop(row);
    }, true);

    controls.addEventListener('click', () => {
      if (!positions) return;
      let index = 0;
      for (const row of rows) {
        if (row.hidden) continue;
        const before = positions.get(row);
        const after = row.getBoundingClientRect().top;
        const offset = before == null ? 20 : Math.max(-56, Math.min(56, before - after));
        const animation = row.animate([
          { opacity: before == null ? 0 : .6, transform: 'translateY(' + offset + 'px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], {
          duration: 370, delay: Math.min(index++, 4) * 28,
          easing: 'cubic-bezier(.18,.76,.2,1)', fill: 'backwards'
        });
        animations.set(row, animation);
        animation.onfinish = () => {
          if (animations.get(row) === animation) animations.delete(row);
        };
      }
      positions = null;
    });
  }
})();
