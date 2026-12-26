(() => {
  const main = document.querySelector('main');
  if (!main) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const clamp = value => Math.max(0, Math.min(1, value));
  const buttons = main.querySelectorAll('.profile-jump, .directory-jumps a, .filters button, .work-views button');

  for (const button of buttons) {
    const label = document.createElement('span');
    label.className = 'motion-label';
    label.append(...button.childNodes);
    button.append(label);
    button.classList.add('motion-control');
    function release() {
      if (!button.hasAttribute('data-follow')) return;
      button.dataset.follow = 'leaving';
      button.style.removeProperty('--follow-x');
      button.style.removeProperty('--follow-y');
    }
    button.addEventListener('pointermove', event => {
      if (!fine.matches || !motion.matches || event.pointerType === 'touch') return;
      const rect = button.getBoundingClientRect();
      const ratioX = clamp((event.clientX - rect.x) / rect.width) - .5;
      const ratioY = clamp((event.clientY - rect.y) / rect.height) - .5;
      const distance = button.classList.contains('profile-jump') ? 20 : 8;
      button.dataset.follow = 'hover';
      button.style.setProperty('--follow-x', (ratioX * distance).toFixed(2) + 'px');
      button.style.setProperty('--follow-y', (ratioY * distance).toFixed(2) + 'px');
    });
    button.addEventListener('pointerleave', release);
    button.addEventListener('pointercancel', release);
    fine.addEventListener('change', release);
    motion.addEventListener('change', release);
  }

  const profile = main.querySelector('.profile-lead');
  const media = main.querySelector('.editorial-photo, .case-film .photo-link');
  const footer = main.matches('.interior-profile, .research-page, .interior-talks') && document.querySelector('footer.archive-contact, footer.site-footer');
  if (!profile && !media && !footer) return;
  let frame = 0;
  function progress(element, height) {
    const box = element.getBoundingClientRect();
    return clamp((height - box.top) / (height + box.height));
  }
  function paint() {
    frame = 0;
    const height = document.documentElement.clientHeight;
    if (profile) profile.style.setProperty('--profile-turn', (progress(profile, height) * 60).toFixed(1) + 'deg');
    if (media) media.style.setProperty('--image-shift', ((progress(media, height) - .5) * 7.6).toFixed(2) + '%');
    if (footer) {
      const remaining = clamp(footer.getBoundingClientRect().top / height);
      main.style.setProperty('--footer-curve', (remaining * Math.min(height * .08, 72)).toFixed(1) + 'px');
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function bind() {
    if (motion.matches) {
      addEventListener('scroll', schedule, {passive: true});
      addEventListener('resize', schedule);
      schedule();
    } else {
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  motion.addEventListener('change', bind);
  bind();
})();
