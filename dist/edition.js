(() => {
  const toggle = document.querySelector('.edition-switch');
  if (!toggle) return;
  const fallback = new URL(toggle.href);
  const path = location.pathname.replace(/index\.html$/, '');
  const simple = toggle.getAttribute('aria-checked') === 'true';
  const projects = ['narrative', 'eden', 'compute', 'custom-models', 'digital-human', 'ai-security'];
  const media = ['cctv-open-talk', 'cctv-finance', 'cctv-yongle', 'china-daily', 'amd-film'];

  // Preserve meaningful bookmarks where the two site maps differ.
  function counterpart(id) {
    if (!id || !document.getElementById(id)) return;
    if (path === '/' || path === '/simple/') {
      const sections = simple
        ? { work: '/#works', talks: '/#gallery', services: '/contact/', contact: '/#contact' }
        : { story: '/simple/career/', works: '/simple/#work', papers: '/simple/career/#papers',
            gallery: '/simple/#talks', contact: '/simple/#contact', message: '/simple/#contact' };
      return Object.hasOwn(sections, id) ? sections[id] : undefined;
    }
    if (path === '/career/') {
      if (id === 'projects') return '/simple/projects/';
      if (id === 'yongle') return '/simple/projects/yongle/';
      if (projects.includes(id)) return '/simple/projects/#' + id;
    }
    if (path === '/simple/career/' && ['papers', 'publications'].includes(id)) return '/research/#' + id;
    if (path === '/research/') return '/simple/career/#' + (id === 'publications' ? id : 'papers');
    if (path === '/talks/') {
      if (id === 'speaking') return '/simple/talks/';
      if (id === 'media') return '/simple/media/';
      if (media.includes(id)) return '/simple/media/#' + id;
    }
    if (path === '/simple/media/' && media.includes(id)) return '/talks/#' + id;
    if (path === '/simple/projects/' && projects.includes(id)) return '/career/#' + id;
    if (!fallback.hash && !['experience', 'education'].includes(id) &&
        !id.startsWith('inquiry-') && !id.endsWith('-title') && !id.endsWith('-error')) {
      return fallback.pathname + '#' + id;
    }
  }
  function sync() {
    const target = new URL(counterpart(location.hash.slice(1)) || fallback, location.origin);
    target.search = location.search;
    toggle.href = target.href;
  }
  sync();
  window.addEventListener('hashchange', sync);
  window.addEventListener('pageshow', sync);
  // Some sections update the address with pushState, without a hashchange event.
  toggle.addEventListener('click', event => {
    sync();
    if (!simple || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    try { sessionStorage.setItem('portfolio:welcomed', '1'); } catch {}
  });
  toggle.addEventListener('keydown', event => {
    if (event.key !== ' ') return;
    event.preventDefault();
    if (!event.repeat) toggle.click();
  });
})();
