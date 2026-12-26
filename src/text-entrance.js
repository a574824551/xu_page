(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('IntersectionObserver' in window)) return;
  const root = document.documentElement;
  root.classList.add('text-entrances');

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) reveal(entry.target, true);
    }
  }, { threshold: .02 });

  function reveal(element, animate) {
    observer.unobserve(element);
    const unseen = !element.classList.contains('text-seen');
    element.classList.add('text-seen');
    element.classList.toggle('text-arriving', animate && unseen);
  }

  function watch() {
    if (!root.classList.contains('text-entrances')) return;
    for (const element of document.querySelectorAll('[data-entrance]:not(.text-seen)')) {
      observer.observe(element);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch, { once: true });
  else watch();

  document.addEventListener('animationend', event => {
    if (event.animationName === 'text-arrival') event.target.classList.remove('text-arriving');
  });

  // Keyboard users can act on a link even while the surrounding text is entering.
  document.addEventListener('focusin', ({ target }) => {
    if (!target.matches('a, button, input, select, textarea, [tabindex="0"]')) return;
    const parent = target.closest('[data-entrance]');
    if (parent) reveal(parent, false);
    for (const child of target.querySelectorAll('[data-entrance]')) reveal(child, false);
  });
  motion.addEventListener('change', ({ matches }) => {
    if (!matches) return;
    observer.disconnect();
    root.classList.remove('text-entrances');
    for (const element of document.querySelectorAll('.text-arriving')) element.classList.remove('text-arriving');
  });
})();
