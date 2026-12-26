(() => {
  const names = new Map([
    ['/', '首页'],
    ['/career/', '工作履历'],
    ['/research/', '研究论文'],
    ['/talks/', '演讲与媒体'],
    ['/contact/', '联系合作'],
    ['/projects/yongle/', '永乐宫壁画']
  ]);
  function pagePath(pathname) {
    return pathname.replace(/(?:index\.html|\/+)$/, '').replace(/\/?$/, '/');
  }

  const current = pagePath(location.pathname);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  if (!names.has(current) || typeof HTMLDialogElement === 'undefined' ||
      typeof HTMLDialogElement.prototype.showModal !== 'function') return;

  const journeyKey = 'portfolio:curtain';
  const navigationType = performance.getEntriesByType('navigation')[0]?.type;
  let fromLink = false;
  try {
    const mark = JSON.parse(sessionStorage.getItem(journeyKey));
    sessionStorage.removeItem(journeyKey);
    fromLink = navigationType !== 'reload' && mark?.to === current && Date.now() - mark.at < 60000;
  } catch { /* Web storage can be disabled. The referrer still covers ordinary links. */ }
  if (!fromLink && navigationType !== 'reload' && document.referrer) {
    const ref = new URL(document.referrer);
    fromLink = ref.origin === location.origin && names.has(pagePath(ref.pathname)) && pagePath(ref.pathname) !== current;
  }
  const isArrival = current !== '/' || fromLink || navigationType === 'back_forward';
  if (isArrival && !motion.matches) root.dataset.routeArrival = names.get(current);

  let curtain, destination, timer;
  function dismiss() {
    clearTimeout(timer);
    delete root.dataset.routeArrival;
    root.classList.remove('route-revealing');
    if (curtain) {
      curtain.close();
      curtain.remove();
      curtain = null;
    }
  }
  function depart() {
    if (!destination) return;
    clearTimeout(timer);
    const url = destination;
    destination = null;
    try {
      sessionStorage.setItem(journeyKey, JSON.stringify({ to: pagePath(url.pathname), at: Date.now() }));
    } catch { /* Continue with the native URL even without storage. */ }
    location.assign(url.href);
  }
  function show(phase, name, brief = false) {
    dismiss();
    curtain = document.createElement('dialog');
    curtain.className = 'route-curtain';
    curtain.dataset.phase = phase;
    curtain.setAttribute('aria-label', name);
    curtain.setAttribute('tabindex', '-1');
    curtain.style.setProperty('--arrival-hold', brief ? '0ms' : '40ms');
    const sheet = document.createElement('div');
    sheet.className = 'route-sheet';
    const label = document.createElement('span');
    label.className = 'route-label';
    label.setAttribute('aria-hidden', 'true');
    label.textContent = '• ' + name;
    curtain.append(sheet, label);
    document.body.append(curtain);
    curtain.addEventListener('cancel', event => {
      event.preventDefault();
      if (phase === 'cover') destination = null;
      dismiss();
    });
    curtain.addEventListener('wheel', event => event.preventDefault(), { passive: false });
    curtain.addEventListener('touchmove', event => event.preventDefault(), { passive: false });
    curtain.showModal();
    if (phase === 'reveal') root.classList.add('route-revealing');
    const finish = phase === 'cover' ? depart : dismiss;
    sheet.addEventListener('animationend', event => {
      if (!event.pseudoElement && event.target === sheet) finish();
    });
    timer = setTimeout(finish, phase === 'cover' ? 300 : 430);
  }

  function arrive() {
    if (root.hasAttribute('data-route-arrival') && !motion.matches) {
      show('reveal', names.get(current), fromLink || navigationType === 'back_forward');
    } else delete root.dataset.routeArrival;
  }
  document.addEventListener('DOMContentLoaded', arrive, { once: true });

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey || motion.matches) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
    const url = new URL(link.href, location.href);
    const next = pagePath(url.pathname);
    if (url.origin !== location.origin || !names.has(next) || next === current) return;
    event.preventDefault();
    if (destination) return;
    destination = url;
    show('cover', names.get(next));
  });
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    if (destination) depart();
    dismiss();
  });
  window.addEventListener('popstate', () => {
    if (destination) {
      destination = null;
      dismiss();
    }
  });
  window.addEventListener('pagehide', () => {
    destination = null;
    dismiss();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted && !motion.matches) show('reveal', names.get(current), true);
  });
})();
