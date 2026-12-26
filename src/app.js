(() => {
  const data = window.PORTFOLIO_CONTENT;
  const root = document.documentElement;
  const hero = document.getElementById('hero');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const maxScroll = () => Math.max(0, root.scrollHeight - root.clientHeight);
  const chapters = Array.from(document.querySelectorAll('main > .page-section'), section => ({
    section, bar: section.querySelector('.section-bar')
  }));

  function measureChapters() {
    for (const chapter of chapters) {
      const { section, bar } = chapter;
      chapter.start = section.offsetTop;
      chapter.rule = chapter.start + bar.offsetTop + bar.offsetHeight;
      chapter.end = chapter.start + section.offsetHeight;
    }
    queueFrame();
  }

  function progress(value) {
    const t = clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
  }

  function setProgress(element, name, value) {
    const rounded = value.toFixed(3);
    if (element.style.getPropertyValue(name) !== rounded) element.style.setProperty(name, rounded);
  }

  function updateChapterMotion() {
    if (reducedMotion.matches) return;
    const y = window.scrollY;
    const viewport = root.clientHeight;
    setProgress(hero, '--hero-exit', progress((.94 - (chapters[0].start - y) / viewport) / .87));
    for (const chapter of chapters) {
      const lineY = (chapter.rule - y) / viewport;
      const bottom = (chapter.end - y) / viewport;
      const enter = progress((.87 - lineY) / .65);
      const exit = chapter === chapters[chapters.length - 1] ? 0 : progress((.88 - bottom) / .72);
      setProgress(chapter.section, '--rule-progress', progress((1 - lineY) / .58));
      setProgress(chapter.section, '--chapter-enter', enter);
      setProgress(chapter.section, '--chapter-exit', exit);
    }
  }

  if (data) {
    hero.querySelector('.wordmark-name').textContent = data.wordmark;
    hero.querySelector('#portfolio-name').textContent = data.headline;
  }

  let nextY = null;
  let position = window.scrollY;
  let frameId = 0;
  let previousTime = 0;
  const rail = document.querySelector('.scroll-rail');
  const thumb = rail.querySelector('.scroll-thumb');
  let hideThumbTimer = 0;
  let thumbOffset = null;
  let thumbTravel = 0;

  function updateThumb(reveal) {
    const viewport = root.clientHeight;
    const height = Math.max(26, viewport * viewport / root.scrollHeight);
    thumbTravel = Math.max(0, viewport - height);
    thumb.style.height = height + 'px';
    thumb.style.transform = 'translateY(' + (window.scrollY / (maxScroll() || 1) * thumbTravel) + 'px)';
    if (!reveal) return;
    rail.classList.add('is-scrolling');
    clearTimeout(hideThumbTimer);
    hideThumbTimer = setTimeout(() => {
      if (thumbOffset === null) rail.classList.remove('is-scrolling');
    }, 570);
  }
  thumb.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    cancelScroll();
    thumbOffset = event.clientY - thumb.getBoundingClientRect().top;
    thumb.setPointerCapture(event.pointerId);
  });
  thumb.addEventListener('pointermove', event => {
    if (thumbOffset === null || !thumbTravel) return;
    window.scrollTo(0, maxScroll() * clamp((event.clientY - thumbOffset) / thumbTravel, 0, 1));
  });
  thumb.addEventListener('lostpointercapture', () => {
    thumbOffset = null;
    updateThumb(true);
  });

  function queueFrame() {
    if (!frameId && !document.hidden) frameId = requestAnimationFrame(draw);
  }
  function draw(now) {
    frameId = 0;
    const dt = previousTime ? Math.min((now - previousTime) / 1000, .05) : 1 / 60;
    previousTime = now;
    if (nextY !== null) {
      position += (nextY - position) * (1 - Math.exp(-dt * 12));
      if (reducedMotion.matches || Math.abs(nextY - position) <= .5) {
        position = nextY;
        nextY = null;
      }
      window.scrollTo(0, position);
    }
    root.classList.toggle('nav-past-intro', window.scrollY > root.clientHeight * .3);
    updateChapterMotion();
    if (nextY !== null) queueFrame();
    else previousTime = 0;
  }
  function resize() {
    if (nextY !== null) nextY = clamp(nextY, 0, maxScroll());
    updateThumb(false);
    measureChapters();
  }
  function scrollToY(y) {
    if (nextY === null) position = window.scrollY;
    nextY = clamp(y, 0, maxScroll());
    if (reducedMotion.matches) {
      window.scrollTo(0, nextY);
      nextY = null;
    } else queueFrame();
  }

  document.addEventListener('wheel', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || reducedMotion.matches || root.classList.contains('intro-covered') ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY ||
        document.querySelector('dialog[open], [aria-modal="true"]:not([hidden])')) return;
    event.preventDefault();
    const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
    scrollToY((nextY ?? window.scrollY) + event.deltaY * scale);
  }, { passive: false });

  function sectionFor(hash) {
    if (hash === '#services') return document.getElementById('papers');
    if (hash === '#message') return document.getElementById('contact');
    const id = hash.slice(1);
    const destination = document.getElementById(id);
    return destination?.matches('main > section') ? destination : null;
  }
  function sectionTop(section) {
    if (section === hero) return 0;
    const inset = section.id === 'story' && innerWidth > 700 ? innerHeight * .048 : 0;
    return section.offsetTop + inset;
  }
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const section = sectionFor(anchor.hash);
    if (!section) return;
    event.preventDefault();
    if (location.hash !== anchor.hash) history.pushState(null, '', anchor.hash);
    section.focus({ preventScroll: true });
    scrollToY(sectionTop(section));
  });

  // Cleanly release one-shot Hero entrance animation locks once finished so viewport resizes never replay delays.
  if (root.classList.contains('hero-anim')) {
    let releaseTimer = 0;
    const clearHeroAnim = () => {
      if (root.classList.contains('intro-playing') || !root.classList.contains('hero-reveal')) return;
      root.classList.remove('hero-anim', 'hero-reveal');
    };
    const portraitSvg = hero.querySelector('.hero-ed-portrait-svg');
    portraitSvg?.addEventListener('animationend', event => {
      if (event.animationName !== 'hero-portrait-in') return;
      clearTimeout(releaseTimer);
      releaseTimer = setTimeout(clearHeroAnim, 520);
    });
    if (!root.classList.contains('intro-playing')) releaseTimer = setTimeout(clearHeroAnim, 2200);
  }

  // ── Subtle 2.5D pointer depth parallax on Hero (desktop fine pointer only) ──
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  let pxTarget = 0, pyTarget = 0, pxCurr = 0, pyCurr = 0;
  let pxFrame = 0, pxPrev = 0;

  function applyHeroParallax(x, y) {
    hero.style.setProperty('--hero-px', x.toFixed(4));
    hero.style.setProperty('--hero-py', y.toFixed(4));
  }
  function stepHeroParallax(now) {
    pxFrame = 0;
    const dt = pxPrev ? Math.min((now - pxPrev) / 1000, .05) : 1 / 60;
    pxPrev = now;
    const ease = 1 - Math.exp(-dt * 5.8);
    pxCurr += (pxTarget - pxCurr) * ease;
    pyCurr += (pyTarget - pyCurr) * ease;
    const settled = Math.abs(pxTarget - pxCurr) < .0008 && Math.abs(pyTarget - pyCurr) < .0008;
    if (settled) {
      pxCurr = pxTarget;
      pyCurr = pyTarget;
      pxPrev = 0;
    } else if (!document.hidden) {
      pxFrame = requestAnimationFrame(stepHeroParallax);
    }
    applyHeroParallax(pxCurr, pyCurr);
  }
  function queueParallax() {
    if (!pxFrame && !document.hidden && !reducedMotion.matches) {
      pxFrame = requestAnimationFrame(stepHeroParallax);
    }
  }
  function resetHeroParallax() {
    pxTarget = 0;
    pyTarget = 0;
    if (reducedMotion.matches) {
      pxCurr = 0;
      pyCurr = 0;
      applyHeroParallax(0, 0);
    } else if (Math.abs(pxCurr) > .0008 || Math.abs(pyCurr) > .0008) {
      queueParallax();
    }
  }
  window.addEventListener('pointermove', event => {
    if (!finePointer.matches || reducedMotion.matches || event.pointerType !== 'mouse') return;
    if (root.classList.contains('intro-covered') || window.scrollY > root.clientHeight * .9 ||
        document.querySelector('dialog[open], [aria-modal="true"]:not([hidden])')) {
      resetHeroParallax();
      return;
    }
    const nx = clamp((event.clientX / (innerWidth || 1)) * 2 - 1, -1, 1);
    const ny = clamp((event.clientY / (innerHeight || 1)) * 2 - 1, -1, 1);
    pxTarget = nx;
    pyTarget = ny;
    queueParallax();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', resetHeroParallax, { passive: true });
  window.addEventListener('blur', resetHeroParallax);
  document.addEventListener('site-menu-open', resetHeroParallax);

  function cancelScroll() { nextY = null; }
  window.addEventListener('scroll', () => {
    updateThumb(true);
    if (window.scrollY > root.clientHeight * .9) resetHeroParallax();
    queueFrame();
  }, { passive: true });
  document.addEventListener('site-menu-open', cancelScroll);
  window.addEventListener('pointerdown', cancelScroll, { passive: true });
  window.addEventListener('touchstart', cancelScroll, { passive: true });
  window.addEventListener('keydown', e => {
    if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(e.key)) cancelScroll();
  });
  window.addEventListener('popstate', () => {
    cancelScroll();
    const section = sectionFor(location.hash);
    if (section) requestAnimationFrame(() => window.scrollTo(0, sectionTop(section)));
  });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => { previousTime = 0; pxPrev = 0; queueFrame(); });
  reducedMotion.addEventListener('change', () => { resetHeroParallax(); queueFrame(); });
  const chapterObserver = new ResizeObserver(measureChapters);
  for (const { section } of chapters) chapterObserver.observe(section);
  resize();
  window.addEventListener('load', () => {
    const destination = sectionFor(location.hash);
    if (destination && nextY === null) window.scrollTo(0, sectionTop(destination));
  }, { once: true });
  document.fonts.ready.then(resize);
})();
