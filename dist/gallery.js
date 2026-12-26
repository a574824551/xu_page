(() => {
  const mount = document.querySelector('.gallery-mount');
  if (!mount) return;

  const photos = [
    ['yunqi-stage', '2026.09.23', '阿里云栖大会', '世界模型专题论坛现场', '/talks/#yunqi'],
    ['jinqiu-talk', '2026.09.13', '锦秋之夜', '分享互动娱乐如何改变内容与体验', '/talks/#jinqiu'],
    ['youtube-stage', '2026.06.17', 'One-YouTube · 谷歌 AIDC 生态峰会', '杭州峰会现场', '/talks/#youtube'],
    ['cctv-open-talk', '2026.06.06', 'CCTV-1《开讲啦》', '节目录制现场合影', '/talks/#cctv-open-talk'],
    ['cupl-workshop', '2026.05.06', '中国政法大学 × Fungimind', 'AI 漫剧创作与版权合规研讨会 · 角色设计工作坊', '/talks/#copyright'],
    ['cctv-finance', '2026.02.15', 'CCTV-2《第一时间》', '谈 Seedance 2.0 与 AI 视频创作流程', '/talks/#cctv-finance'],
    ['ceis-talk', '2026.01', 'CEIS2026 中国娱乐产业年会', 'AIGC 超级创作者路演现场', '/talks/#ceis'],
    ['smp2025', '2025.11.22', 'SMP2025 企业论坛', '分享 AIGC 在互动娱乐中的应用', '/talks/#smp2025'],
    ['yongle-cctv', '2024.12.21', 'CCTV-12《道德观察》', '永乐宫壁画 AI 数字修复项目采访', '/talks/#cctv-yongle'],
    ['yunqi-talk', '2026.09.23', '阿里云栖大会', '主题演讲《从内容生成到世界共创》', '/talks/#yunqi'],
    ['yunqi-panel', '2026.09.23', '阿里云栖大会', '“世界模型的下一站”圆桌交流', '/talks/#yunqi'],
    ['yunqi-room', '2026.09.23', '阿里云栖大会', '专题论坛交流现场', '/talks/#yunqi'],
    ['jinqiu-room', '2026.09.13', '锦秋之夜', '互动娱乐专题分享现场', '/talks/#jinqiu'],
    ['jinqiu-discussion', '2026.09.13', '锦秋之夜', '创作者与互动体验圆桌讨论', '/talks/#jinqiu'],
    ['youtube-talk', '2026.06.17', 'One-YouTube · 谷歌 AIDC 生态峰会', '产业同行交流现场', '/talks/#youtube'],
    ['copyright-talk', '2026.05.06', '中国政法大学 × Fungimind', 'AI 漫剧生产流程与版权合规演讲', '/talks/#copyright'],
    ['copyright-roundtable', '2026.05.06', '中国政法大学 × Fungimind', '知识产权与全球化圆桌讨论', '/talks/#copyright'],
    ['ceis-poster', '2026.01', 'CEIS2026 中国娱乐产业年会', '金河豚荣誉与活动视觉', '/talks/#ceis']
  ].map(([key, date, title, caption, href]) => ({
    key, date, title, caption, href, alt: title + ' · ' + caption
  }));
  // 18 distinct photos spread across 6 columns to avoid visible repetition in one viewport.
  const columns = [
    { order: [0, 4, 13, 2, 16, 8], speed: -21.8, offset: 3 },
    { order: [6, 9, 3, 14, 7, 12], speed: 30, offset: -65 },
    { order: [10, 1, 15, 5, 17, 11], speed: -25.5, offset: -26 },
    { order: [12, 8, 0, 11, 4, 6], speed: 18.1, offset: -181 },
    { order: [7, 16, 10, 3, 13, 14], speed: -31.4, offset: -60 },
    { order: [5, 17, 9, 15, 2, 1], speed: 24.5, offset: 39 }
  ];
  const photoPath = (photo, small) => '/assets/photos/' + photo.key + (small ? '-small.webp' : '.webp');
  const pitch = 90.55;
  const wall = document.createElement('div');
  wall.className = 'gallery-window';
  const pose = document.createElement('div');
  pose.className = 'gallery-pose';
  const plane = document.createElement('div');
  plane.className = 'gallery-plane';
  pose.append(plane);
  wall.append(pose);
  mount.append(wall);

  const keyboardPhotos = new Set();
  for (const [columnIndex, column] of columns.entries()) {
    const strip = document.createElement('div');
    strip.className = 'gallery-strip';
    const loop = column.order.length * pitch;
    strip.dataset.direction = column.speed > 0 ? 'down' : 'up';
    strip.style.setProperty('--column-x', (columnIndex * 100) + 'px');
    strip.style.setProperty('--column-y', (column.offset - loop) + 'px');
    strip.style.setProperty('--loop-size', loop + 'px');
    strip.style.setProperty('--loop-duration', (loop / Math.abs(column.speed)) + 's');
    // Repeat the finite set so strips can loop without exposing their ends.
    for (let copy = 0; copy < 4; copy++) {
      for (const index of column.order) {
        const photo = photos[index];
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'gallery-tile';
        tile.dataset.photo = index;
        tile.setAttribute('aria-label', '放大：' + photo.alt);
        if (copy === 1 && !keyboardPhotos.has(index)) {
          keyboardPhotos.add(index);
        } else {
          tile.tabIndex = -1;
          tile.setAttribute('aria-hidden', 'true');
        }
        const img = document.createElement('img');
        img.src = photoPath(photo, true);
        img.alt = '';
        img.decoding = 'async';
        img.loading = 'lazy';
        img.draggable = false;
        tile.append(img);
        strip.append(tile);
      }
    }
    plane.append(strip);
  }

  function fitWall() {
    const { width, height } = wall.getBoundingClientRect();
    if (!width || !height) return;
    // On narrow portrait viewports, window a larger wall to retain usable targets.
    const portrait = width < 700 && height > width;
    const sx = portrait ? Math.max(width / 720, height / 745) : width / 1106;
    const sy = portrait ? sx : height / 617;
    const dx = (width - 1106 * sx) * .5;
    const dy = (height - 617 * sy) * .5;
    const g = -.03273735;
    const h = -.02944773;
    // Projective mapping from the wall plane to the reference frame.
    const matrix = [
      (122.5955 * sx + dx * g) / 100, ((-22.5565 - 75 * g) * sy + dy * g) / 100, 0, g / 100,
      (-16.3091 * sx + dx * h) / 100, ((94.4589 - 75 * h) * sy + dy * h) / 100, 0, h / 100,
      0, 0, 1, 0, 110.7036 * sx + dx, 145 * sy + dy, 0, 1
    ];
    plane.style.transform = 'matrix3d(' + matrix.join(',') + ')';
  }

  new ResizeObserver(fitWall).observe(wall);
  fitWall();

  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-dialog';
  dialog.setAttribute('aria-label', '现场照片与资料');
  const figure = document.createElement('figure');
  const figcaption = document.createElement('figcaption');
  figcaption.setAttribute('aria-live', 'polite');
  const date = document.createElement('span');
  date.className = 'gallery-photo-date';
  const text = document.createElement('div');
  text.className = 'gallery-photo-text';
  const title = document.createElement('strong');
  const caption = document.createElement('span');
  text.append(title, caption);
  const detailLink = document.createElement('a');
  detailLink.textContent = '查看详情';
  figcaption.append(date, text, detailLink);
  const displayPhoto = document.createElement('img');
  displayPhoto.draggable = false;
  const close = document.createElement('button');
  close.className = 'gallery-dialog-close';
  close.type = 'button';
  close.setAttribute('aria-label', '关闭照片');
  close.innerHTML = '<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="m5 5 10 10m0-10L5 15"/></svg>';
  const imageSlot = document.createElement('div');
  imageSlot.className = 'gallery-image-slot';
  imageSlot.append(displayPhoto);
  figure.append(imageSlot, figcaption);
  const nav = document.createElement('nav');
  nav.className = 'gallery-photo-nav';
  nav.setAttribute('aria-label', '照片浏览');
  for (const [step, label] of [[-1, '上一张'], [1, '下一张']]) {
    const control = document.createElement('button');
    control.type = 'button';
    control.textContent = label;
    control.addEventListener('click', () => showPhoto(current + step));
    nav.append(control);
  }
  dialog.append(figure, close, nav);
  document.body.append(dialog);

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let visible = false;
  let opener = null;

  function syncAnimation() {
    mount.toggleAttribute('data-active', visible && !document.hidden && !dialog.open);
  }
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    syncAnimation();
  }).observe(mount);
  document.addEventListener('visibilitychange', syncAnimation);

  function showPhoto(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    displayPhoto.src = photoPath(photo, false);
    displayPhoto.alt = photo.alt;
    date.textContent = photo.date;
    title.textContent = photo.title;
    caption.textContent = photo.caption;
    detailLink.href = photo.href;
    // Opening starts the CSS entrance. Rewind it for each change in the open viewer.
    if (dialog.open) {
      for (const animation of figcaption.getAnimations({ subtree: true })) {
        if (animation.animationName !== 'gallery-caption-enter') continue;
        animation.currentTime = 0;
        animation.play();
      }
    }
  }
  mount.addEventListener('click', event => {
    const tile = event.target.closest('.gallery-tile');
    if (!tile) return;
    opener = tile;
    showPhoto(Number(tile.dataset.photo));
    dialog.showModal();
    syncAnimation();
    close.focus({ preventScroll: true });
  });
  close.addEventListener('click', () => dialog.close());
  detailLink.addEventListener('click', event => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) dialog.close();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target === imageSlot) dialog.close();
  });
  dialog.addEventListener('close', () => {
    syncAnimation();
    if (opener) opener.focus({ preventScroll: true });
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('wheel', event => {
    event.preventDefault();
    event.stopPropagation();
  }, { passive: false });
  let touchStart;
  dialog.addEventListener('touchstart', event => {
    const touch = event.changedTouches[0];
    touchStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  dialog.addEventListener('touchend', event => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) showPhoto(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  mount.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reduceMotion.matches) return;
    const rect = mount.getBoundingClientRect();
    pose.style.setProperty('--gallery-dx', (((event.clientX - rect.left) / rect.width - .5) * 3) + 'px');
    pose.style.setProperty('--gallery-dy', (((event.clientY - rect.top) / rect.height - .5) * 2) + 'px');
  });
  mount.addEventListener('pointerleave', () => {
    pose.style.removeProperty('--gallery-dx');
    pose.style.removeProperty('--gallery-dy');
  });
})();
