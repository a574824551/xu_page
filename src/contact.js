(() => {
  const mount = document.querySelector('.contact-mount, .site-footer');
  if (!mount) return;
  const archiveFooter = mount.matches('.site-footer');
  const archiveNav = mount.querySelector('.footer-links');
  if (archiveFooter) {
    mount.classList.remove('site-footer');
    mount.classList.add('archive-contact', 'contact-mount');
  }

  mount.innerHTML = `
    <div class="contact-main">
      <div class="contact-heading">
        <h3 lang="en" translate="no" aria-label="Let’s work together">
          <span class="contact-heading-line" data-entrance><span class="contact-avatar" aria-hidden="true"><img src="/assets/xu-jinghui.jpeg" alt="" width="1859" height="846" loading="lazy"></span>Let’s work</span>
          <span class="contact-heading-line" data-entrance="body">together</span>
        </h3>
        <span class="contact-direction" aria-hidden="true"></span>
      </div>
      <div class="contact-rule">
        <div class="contact-orb-seat">
          <a class="contact-orb" href="/contact/" aria-label="联系徐京徽，了解合作方式与电话">
            <span class="contact-orb-mark" data-entrance="body"><svg class="contact-orb-logo" viewBox="0 0 447.11 230.44" fill="currentColor" aria-hidden="true"><path d="M 27.70 36.49 A 15.80 15.80 0 0 0 27.70 56.80 L 53.22 87.22 A 15.80 15.80 0 0 0 77.43 87.22 L 83.17 80.38 A 15.80 15.80 0 0 0 83.17 60.06 L 57.65 29.64 A 15.80 15.80 0 0 0 33.44 29.64 L 27.70 36.49 Z"/><path d="M 27.70 173.63 A 15.80 15.80 0 0 0 27.70 193.95 L 33.44 200.80 A 15.80 15.80 0 0 0 57.65 200.80 L 178.47 56.80 A 15.80 15.80 0 0 0 178.47 36.49 L 172.73 29.64 A 15.80 15.80 0 0 0 148.52 29.64 L 27.70 173.63 Z"/><path d="M 122.99 150.06 A 15.80 15.80 0 0 0 122.99 170.38 L 148.52 200.80 A 15.80 15.80 0 0 0 172.73 200.80 L 293.55 56.80 A 15.80 15.80 0 0 0 293.55 36.49 L 287.80 29.64 A 15.80 15.80 0 0 0 263.60 29.64 L 163.07 149.44 A 3.20 3.20 0 0 1 158.17 149.44 L 150.63 140.46 A 12.78 12.78 0 0 0 131.05 140.46 L 122.99 150.06 Z"/><path d="M 269.54 112.56 A 15.80 15.80 0 0 0 269.54 132.88 L 284.46 150.66 A 3.20 3.20 0 0 1 284.46 154.78 L 268.64 173.63 A 15.80 15.80 0 0 0 268.64 193.95 L 274.38 200.80 A 15.80 15.80 0 0 0 298.59 200.80 L 419.41 56.80 A 15.80 15.80 0 0 0 419.41 36.49 L 413.67 29.64 A 15.80 15.80 0 0 0 389.46 29.64 L 315.01 118.37 A 3.20 3.20 0 0 1 310.11 118.37 L 299.49 105.72 A 15.80 15.80 0 0 0 275.28 105.72 L 269.54 112.56 Z"/></svg></span>
          </a>
        </div>
      </div>
      <div class="footer-methods" aria-label="直接联系">
        <a href="mailto:xujinghuigg@vip.qq.com"><span data-entrance="body">xujinghuigg@vip.qq.com</span></a>
        <a href="tel:13717603751" aria-label="拨打电话 137 1760 3751"><span data-entrance="detail">137 1760 3751</span></a>
      </div>
    </div>
    <${archiveFooter ? 'div' : 'footer'} class="contact-footer">
      <div class="contact-footer-actions" data-entrance="detail">
        <div class="contact-footer-icons" aria-label="社交媒体">
          <a href="/contact/" aria-label="微信" title="微信">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M9.6 4.5C5.65 4.5 2.5 7.12 2.5 10.35c0 1.84 1.01 3.48 2.6 4.56l-.65 1.97 2.28-1.14c.9.27 1.87.41 2.87.41.22 0 .44-.01.66-.03a4.96 4.96 0 0 1-.26-1.58c0-3.02 2.86-5.46 6.42-5.46.18 0 .35.01.52.02C16.32 6.46 13.26 4.5 9.6 4.5ZM7.35 9.1a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Zm4.5 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Zm4.57.95c-3.12 0-5.67 2.08-5.67 4.65s2.55 4.65 5.67 4.65c.78 0 1.52-.13 2.2-.36l1.82.92-.52-1.56c1.27-.86 2.08-2.16 2.08-3.65 0-2.57-2.54-4.65-5.58-4.65Zm-1.84 3.85a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm3.68 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"/></svg>
          </a>
          <a class="social-xhs" href="https://www.xiaohongshu.com/" target="_blank" rel="noopener noreferrer" aria-label="小红书" title="小红书">
            <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><text x="16" y="19.2" text-anchor="middle" font-size="8.6" font-weight="800" letter-spacing="-0.3" font-family="PingFang SC, Noto Sans CJK SC, Microsoft YaHei, sans-serif">小红书</text></svg>
          </a>
          <a href="https://www.bilibili.com/video/BV1MyVp6UEmX/" target="_blank" rel="noopener noreferrer" aria-label="哔哩哔哩" title="哔哩哔哩">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7.6 4.6 2.6 2.6M16.4 4.6l-2.6 2.6"/><rect x="3.5" y="7.2" width="17" height="12.2" rx="3.2"/><path d="M8.6 12.1v1.8M15.4 12.1v1.8"/></svg>
          </a>
          <a href="https://www.douyin.com/" target="_blank" rel="noopener noreferrer" aria-label="抖音" title="抖音">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.58 5.82A4.35 4.35 0 0 1 15.5 3h-3.08v11.58a2.58 2.58 0 1 1-1.84-2.47V8.94a5.7 5.7 0 1 0 4.92 5.64V8.86a7.38 7.38 0 0 0 4.34 1.4V7.16a4.4 4.4 0 0 1-3.26-1.34Z"/></svg>
          </a>
          <a href="https://weibo.com/" target="_blank" rel="noopener noreferrer" aria-label="微博" title="微博">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.48 19.65c-4.46 0-7.98-2.06-7.98-4.96 0-1.57 1.05-3.44 2.86-5.15 2.4-2.27 5.2-3.27 6.22-2.25.44.44.48 1.21.2 2.13-.06.19.12.32.28.25 1.18-.5 2.48-.6 3.24-.03.65.49.71 1.31.32 2.26-.07.17.07.33.24.34 1.62.14 2.74 1.18 2.74 2.54 0 2.88-3.68 4.87-8.12 4.87Zm.04-7.4c-2.37-.15-4.46 1.06-4.68 2.7-.22 1.64 1.52 3.09 3.88 3.24 2.37.15 4.46-1.06 4.68-2.7.22-1.64-1.52-3.09-3.88-3.24Zm-.95 4.54a1.62 1.62 0 1 1 0-3.24 1.62 1.62 0 0 1 0 3.24Z"/><path d="M16.15 6.45a4.4 4.4 0 0 1 3.4 3.4M16.8 4.3a6.9 6.9 0 0 1 4.9 4.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </a>
        </div>
      </div>
      <p class="contact-footer-copy" lang="en" translate="no">Copyright © 2026 Jinghui Xu.</p>
    </${archiveFooter ? 'div' : 'footer'}>`;

  const arrow = document.getElementById('arrow-up-right');
  const direction = mount.querySelector('.contact-direction');
  if (arrow) direction.append(arrow.content.cloneNode(true));
  else direction.innerHTML = '<svg focusable="false" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.55"><path d="M3.5 16.5 16.1 3.9M4.5 3.8h11.8v11.8"/></svg>';

  const scrollMotion = matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
  const pointerMotion = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
  let scrollFrame = 0;
  function placeFooter() {
    scrollFrame = 0;
    const bounds = mount.getBoundingClientRect();
    const remaining = Math.max(0, Math.min(bounds.height, bounds.bottom - innerHeight));
    mount.style.setProperty('--orb-travel', `${(-remaining * .1).toFixed(2)}px`);
    mount.style.setProperty('--arrow-turn', `${(15 * remaining / Math.max(1, bounds.height)).toFixed(2)}deg`);
  }
  function requestPlacement() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(placeFooter);
  }
  function bindScrollMotion() {
    if (scrollMotion.matches) {
      addEventListener('scroll', requestPlacement, { passive: true });
      addEventListener('resize', requestPlacement);
      requestPlacement();
    } else {
      removeEventListener('scroll', requestPlacement);
      removeEventListener('resize', requestPlacement);
      cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
      mount.style.removeProperty('--orb-travel');
      mount.style.removeProperty('--arrow-turn');
    }
  }
  bindScrollMotion();
  scrollMotion.addEventListener('change', bindScrollMotion);

  for (const control of mount.querySelectorAll('.contact-orb, .footer-methods a, .contact-footer-icons a')) {
    const isOrb = control.classList.contains('contact-orb');
    const isSocial = control.closest('.contact-footer-icons') !== null;
    const strength = isOrb ? 100 : isSocial ? 10 : 25;
    const textStrength = isOrb ? 50 : isSocial ? 4 : 15;
    function track(event) {
      if (!pointerMotion.matches || event.pointerType === 'touch') return;
      const rect = control.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      control.dataset.wash = 'active';
      control.style.setProperty('--glass-x', `${x * 100}%`);
      control.style.setProperty('--glass-y', `${y * 100}%`);
      control.style.setProperty('--magnetic-x', `${(x - .5) * strength}px`);
      control.style.setProperty('--magnetic-y', `${(y - .5) * strength}px`);
      control.style.setProperty('--label-x', `${(x - .5) * textStrength}px`);
      control.style.setProperty('--label-y', `${(y - .5) * textStrength}px`);
    }
    function release() {
      if (control.dataset.wash !== 'active') return;
      control.dataset.wash = 'leaving';
      for (const key of ['--glass-x', '--glass-y', '--magnetic-x', '--magnetic-y', '--label-x', '--label-y']) {
        control.style.removeProperty(key);
      }
    }
    control.addEventListener('pointerenter', track);
    control.addEventListener('pointermove', track);
    control.addEventListener('pointerleave', release);
    control.addEventListener('pointercancel', release);
    control.addEventListener('blur', release);
    pointerMotion.addEventListener('change', release);
  }

  const clock = mount.querySelector('time');
  if (clock) {
    const formatter = new Intl.DateTimeFormat('zh-CN', {
      timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    });
    function updateClock() {
      const now = new Date();
      clock.textContent = formatter.format(now);
      clock.dateTime = now.toISOString();
      window.setTimeout(updateClock, 60000 - (now.getTime() % 60000));
    }
    updateClock();
  }
})();
