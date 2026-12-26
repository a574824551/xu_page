(() => {
  const header = document.querySelector('.section-nav, .site-nav');
  const headerToggle = document.querySelector('.hero-menu-open, .menu-toggle');
  if (!header || !headerToggle || typeof HTMLDialogElement === 'undefined' ||
      typeof HTMLDialogElement.prototype.showModal !== 'function') return;

  const englishSubtitles = {
    '首页': 'Index — Overview & Selected Works',
    '工作履历': 'Career — Leadership & Projects',
    '研究论文': 'Research — Publications & Preprints',
    '演讲与媒体': 'Talks — Keynotes, Courses & Press',
    '联系合作': 'Contact — Consulting & Inquiries'
  };

  const menu = document.createElement('dialog');
  menu.id = 'site-menu';
  menu.className = 'menu-drawer';
  menu.setAttribute('aria-label', '页面导航');
  menu.innerHTML = `
    <div class="menu-panel">
      <div class="menu-frame" aria-hidden="true">
        <span class="menu-frame-line menu-frame-top"><i></i></span>
        <span class="menu-frame-line menu-frame-bottom"><i></i></span>
      </div>
      <div class="menu-sheet">
        <nav class="drawer-links" aria-label="页面导航"></nav>
      </div>
    </div>`;
  const panel = menu.querySelector('.menu-panel');
  const list = menu.querySelector('.drawer-links');
  const control = document.createElement('button');
  control.type = 'button';
  control.className = 'floating-menu';
  control.setAttribute('aria-label', '打开导航菜单');
  control.setAttribute('aria-controls', menu.id);
  control.setAttribute('aria-haspopup', 'dialog');
  control.innerHTML = '<i aria-hidden="true"><span></span><span></span></i>';
  document.body.append(control, menu);

  for (const [row, source] of Array.from(header.querySelectorAll('a')).entries()) {
    const link = document.createElement('a');
    link.href = source.href;
    link.style.setProperty('--row', row);
    if (source.hasAttribute('aria-current')) link.setAttribute('aria-current', source.getAttribute('aria-current'));
    const text = source.textContent.trim();
    const num = document.createElement('span');
    num.className = 'drawer-num';
    num.setAttribute('aria-hidden', 'true');
    num.textContent = String(row + 1).padStart(2, '0');
    const titleWrap = document.createElement('div');
    titleWrap.className = 'drawer-title';
    const label = document.createElement('span');
    label.className = 'drawer-label';
    label.textContent = text;
    titleWrap.append(label);
    if (englishSubtitles[text]) {
      const sub = document.createElement('p');
      sub.className = 'drawer-sub';
      sub.lang = 'en';
      sub.textContent = englishSubtitles[text];
      titleWrap.append(sub);
    }
    const arrow = document.createElement('span');
    arrow.className = 'drawer-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.55"><path d="M3.5 16.5 16.1 3.9M4.5 3.8h11.8v11.8"/></svg>';
    link.append(num, titleWrap, arrow);
    list.append(link);
  }

  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let opener;
  let exitTimer;
  function announce(open) {
    control.setAttribute('aria-expanded', String(open));
    headerToggle.setAttribute('aria-expanded', String(open));
    control.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  }
  function restore(restoreFocus) {
    clearTimeout(exitTimer);
    menu.classList.remove('is-visible');
    if (menu.open) menu.close();
    menu.before(control);
    announce(false);
    if (restoreFocus && opener?.isConnected) opener.focus({ preventScroll: true });
    opener = null;
  }
  function openMenu() {
    clearTimeout(exitTimer);
    if (!menu.open) {
      opener = document.activeElement;
      document.dispatchEvent(new Event('site-menu-open'));
      // One glass button stays in the same viewport position inside the native top layer.
      menu.prepend(control);
      menu.showModal();
      panel.getBoundingClientRect();
    }
    announce(true);
    menu.classList.add('is-visible');
    control.focus({ preventScroll: true });
  }
  function closeMenu() {
    if (!menu.open || !menu.classList.contains('is-visible')) return;
    menu.classList.remove('is-visible');
    if (reduced.matches) restore(true);
    else exitTimer = setTimeout(() => restore(true), 900);
  }
  panel.addEventListener('transitionend', event => {
    if (event.target === panel && !event.pseudoElement && event.propertyName === 'transform' &&
        menu.open && !menu.classList.contains('is-visible')) restore(true);
  });
  menu.addEventListener('cancel', event => {
    event.preventDefault();
    closeMenu();
  });
  menu.addEventListener('click', event => {
    if (event.target === menu) closeMenu();
  });
  menu.addEventListener('close', () => {
    if (!menu.open && menu.contains(control)) restore(true);
  });
  window.addEventListener('pagehide', () => {
    if (menu.open) restore(false);
  });
  window.addEventListener('popstate', () => {
    if (menu.open) restore(false);
  });
  headerToggle.addEventListener('click', openMenu);
  control.addEventListener('click', () => {
    if (menu.classList.contains('is-visible')) closeMenu();
    else openMenu();
  });
  announce(false);
  headerToggle.hidden = false;
  root.classList.add('nav-ready');

  const fineMotion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  for (const target of [...header.querySelectorAll('a'), ...list.querySelectorAll('a'), control]) {
    const round = target === control;
    const strength = round ? 12 : target.closest('.drawer-links') ? 8 : 10;
    function resetMagnet() {
      for (const key of ['--magnet-x', '--magnet-y', '--button-x', '--button-y', '--glass-x', '--glass-y']) {
        target.style.removeProperty(key);
      }
    }
    target.addEventListener('pointermove', event => {
      if (!fineMotion.matches || event.pointerType === 'touch') return;
      const bounds = target.getBoundingClientRect();
      const x = Math.max(-.5, Math.min(.5, (event.clientX - bounds.left) / bounds.width - .5));
      const y = Math.max(-.5, Math.min(.5, (event.clientY - bounds.top) / bounds.height - .5));
      target.style.setProperty('--magnet-x', (x * strength).toFixed(2) + 'px');
      target.style.setProperty('--magnet-y', (y * strength).toFixed(2) + 'px');
      if (round) {
        target.style.setProperty('--button-x', (x * 20).toFixed(2) + 'px');
        target.style.setProperty('--button-y', (y * 20).toFixed(2) + 'px');
        target.style.setProperty('--glass-x', ((x + .5) * 100) + '%');
        target.style.setProperty('--glass-y', ((y + .5) * 100) + '%');
      }
    });
    target.addEventListener('pointerleave', resetMagnet);
    target.addEventListener('pointercancel', resetMagnet);
    target.addEventListener('blur', resetMagnet);
  }
  if (header.classList.contains('site-nav')) {
    const updateTrigger = () => root.classList.toggle('nav-past-intro', window.scrollY > innerHeight * .3);
    window.addEventListener('scroll', updateTrigger, { passive: true });
    window.addEventListener('resize', updateTrigger);
    updateTrigger();
  }
})();
