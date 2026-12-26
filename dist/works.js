(() => {
  const mount = document.querySelector('.works-mount');
  if (!mount) return;

  const projects = [
    {
      id: 'yongle',
      title: '永乐宫壁画 AI 数字修复',
      year: '2024',
      photo: 'yongle-cctv',
      href: '/projects/yongle/'
    },
    {
      id: 'narrative',
      title: 'AI 原生互动内容',
      year: '2025 — 至今',
      photo: 'yunqi-stage',
      href: '/career/#narrative'
    },
    {
      id: 'eden',
      title: 'Eden 创作生态',
      year: '2024',
      glyph: ['Eden'],
      href: '/career/#eden'
    },
    {
      id: 'compute',
      title: '训练算力与国产化适配',
      year: '2023 — 2025',
      glyph: ['昇腾', '昆仑', '寒武纪', '含光'],
      href: '/career/#compute'
    },
    {
      id: 'custom-models',
      title: '生成模型与行业交付',
      year: '2023',
      glyph: ['水墨'],
      href: '/career/#custom-models'
    },
    {
      id: 'ai-security',
      title: 'AI 安全研究与加固平台',
      year: '2020 — 2022',
      photo: 'book-cover',
      href: '/career/#ai-security'
    }
  ];

  const pillLabels = [
    '多模态大模型',
    '互动叙事',
    'AIGC 工作流',
    '数字修复',
    '算力工程',
    'AI 安全'
  ];

  const arrowTpl = document.getElementById('arrow-up-right');
  const makeArrow = () => {
    if (arrowTpl) return arrowTpl.content.cloneNode(true);
    const wrap = document.createElement('span');
    wrap.innerHTML = '<svg focusable="false" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.55"><path d="M3.5 16.5 16.1 3.9M4.5 3.8h11.8v11.8"/></svg>';
    return wrap.firstChild;
  };

  // Build DOM structure matching the 3-beat scroll choreography -> docked 2-column showcase
  const track = document.createElement('div');
  track.className = 'works-track';
  track.innerHTML = `
    <div class="works-stage" data-docked="false">
      <div class="works-intro" aria-hidden="true">
        <p class="works-intro-copy">
          <span class="works-intro-tag is-left">算法前沿</span>
          <span class="works-intro-tag is-right">真实创造</span>
          <span>有些探索始于技术边界，</span>
          <span>有些源于<em class="is-accent" style="font-style:normal">真实的好奇</em>。</span>
          <span class="is-muted">从算法前沿，走向可触摸的创造。</span>
        </p>
      </div>
      <div class="works-dock">
        <div class="works-editorial">
          <div class="works-copy-block">
            <h3>从算法前沿，<br>走向产品、系统与创造。</h3>
            <p>在多模态大模型、互动叙事、算力工程与 AI 安全之间持续实践，把前沿模型能力落到具体可感的作品与工具里。</p>
          </div>
          <div class="works-pill-arena" aria-label="核心方向标签，可拖动互动"></div>
        </div>
        <div class="works-panel">
          <div class="works-panel-head">
            <span class="works-panel-title">代表项目</span>
            <a class="works-panel-all" href="/career/#projects">查看全部</a>
          </div>
          <div class="works-bezel">
            <div class="works-bezel-label">
              <span>徐京徽 · 精选项目</span>
              <span class="works-bezel-count heading-number">06 / 07</span>
            </div>
            <div class="works-slots"></div>
          </div>
        </div>
      </div>
      <div class="works-cards-layer"></div>
    </div>
  `;
  mount.append(track);

  const stage = track.querySelector('.works-stage');
  const dock = track.querySelector('.works-dock');
  const slotsEl = track.querySelector('.works-slots');
  const cardsLayer = track.querySelector('.works-cards-layer');
  const arena = track.querySelector('.works-pill-arena');
  track.querySelector('.works-panel-all').append(makeArrow());

  const slots = [];
  const cards = projects.map((project, index) => {
    const slot = document.createElement('div');
    slot.className = 'works-slot';
    slotsEl.append(slot);
    slots.push(slot);

    const card = document.createElement('a');
    card.href = project.href;
    card.className = 'works-card work-' + project.id;
    card.setAttribute('aria-label', '查看项目：' + project.title);
    card.style.zIndex = String(projects.length - index);

    const media = document.createElement('div');
    media.className = 'works-card-media';
    if (project.photo) {
      const img = new Image();
      img.src = '/assets/photos/' + project.photo + '.webp';
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.draggable = false;
      media.append(img);
    } else if (project.glyph) {
      const glyph = document.createElement('div');
      glyph.className = 'works-card-glyph';
      glyph.setAttribute('aria-hidden', 'true');
      for (const part of project.glyph) {
        const s = document.createElement('span');
        s.textContent = part;
        glyph.append(s);
      }
      media.append(glyph);
    }

    const scrim = document.createElement('div');
    scrim.className = 'works-card-scrim';

    const info = document.createElement('div');
    info.className = 'works-card-info';
    const titleEl = document.createElement('span');
    titleEl.className = 'works-card-title';
    titleEl.textContent = project.title;

    const arrowWrap = document.createElement('span');
    arrowWrap.className = 'works-card-arrow';
    arrowWrap.append(makeArrow());
    info.append(titleEl, arrowWrap);

    card.append(media, scrim, info);
    cardsLayer.append(card);
    return card;
  });

  const compactQuery = matchMedia('(max-width: 860px)');
  const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOut = t => {
    t = clamp(t, 0, 1);
    return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };
  const easeOut = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

  let stageW = 0, stageH = 0, slotBoxes = [], lastDockY = 0;
  let isStatic = false, scrollFrame = 0;

  // ---------------------------------------------------------------------------
  // 2D Rigid-Body Pill Physics Sandbox (gravity + capsule collisions + drag/fling)
  // ---------------------------------------------------------------------------
  const pills = pillLabels.map((label, idx) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'works-pill';
    el.textContent = label;
    el.style.opacity = '0';
    arena.append(el);
    return {
      el, idx,
      x: 0, y: 0, vx: 0, vy: 0,
      a: 0, va: 0,
      w: 110, h: 40,
      drag: null
    };
  });

  let arenaW = 0, arenaH = 0;
  let pillsDropped = false, physFrame = 0, physLast = 0, settleFrames = 0;

  function measureArena() {
    const rect = arena.getBoundingClientRect();
    arenaW = rect.width;
    arenaH = rect.height;
    for (const p of pills) {
      p.w = p.el.offsetWidth || 110;
      p.h = p.el.offsetHeight || 40;
    }
    if (pillsDropped) {
      for (const p of pills) {
        p.x = clamp(p.x, p.w * .5, Math.max(p.w * .5, arenaW - p.w * .5));
        p.y = clamp(p.y, p.h * .5, Math.max(p.h * .5, arenaH - p.h * .5));
      }
      renderPills();
      wakePhysics();
    }
  }

  function resetPills() {
    pillsDropped = false;
    if (physFrame) {
      cancelAnimationFrame(physFrame);
      physFrame = 0;
    }
    for (const p of pills) {
      p.drag = null;
      p.vx = p.vy = p.va = 0;
      p.el.classList.remove('is-dragging');
      p.el.style.opacity = '0';
    }
  }

  function layoutStaticPills() {
    if (!arenaW) measureArena();
    let cx = 0, rowY = Math.max(20, arenaH - 104);
    const gap = 10;
    for (const p of pills) {
      if (cx > 0 && cx + p.w > arenaW) {
        cx = 0;
        rowY += p.h + 10;
      }
      p.x = cx + p.w * .5;
      p.y = rowY + p.h * .5;
      p.a = (p.idx % 2 ? 1 : -1) * (2 + (p.idx % 3) * 1.6);
      p.vx = p.vy = p.va = 0;
      p.el.style.opacity = '1';
      cx += p.w + gap;
    }
    pillsDropped = true;
    renderPills();
  }

  function dropPills() {
    if (pillsDropped || !arenaW) return;
    if (reducedQuery.matches) {
      layoutStaticPills();
      return;
    }
    pillsDropped = true;
    const cols = 3;
    for (let i = 0; i < pills.length; i++) {
      const p = pills[i];
      const col = i % cols;
      const row = Math.floor(i / cols);
      const frac = (col + .5) / cols;
      p.x = clamp(arenaW * frac + (row ? 18 : -14), p.w * .52, Math.max(p.w * .52, arenaW - p.w * .52));
      p.y = -32 - row * 58 - col * 18;
      p.vx = (Math.random() - .5) * 120;
      p.vy = 70 + row * 45;
      p.a = (Math.random() - .5) * 32;
      p.va = (Math.random() - .5) * 95;
      p.el.style.opacity = '1';
    }
    wakePhysics();
  }

  function renderPills() {
    for (const p of pills) {
      p.el.style.transform = `translate3d(${(p.x - p.w * .5).toFixed(2)}px,${(p.y - p.h * .5).toFixed(2)}px,0) rotate(${p.a.toFixed(2)}deg)`;
    }
  }

  function wakePhysics() {
    settleFrames = 0;
    if (!physFrame && !document.hidden) {
      physLast = performance.now();
      physFrame = requestAnimationFrame(stepPhysics);
    }
  }

  // Approximate each pill as three circles (left, center, right) for solid zero-overlap capsule collisions
  function pillCaps(p) {
    const r = p.h * .5;
    const halfSpan = Math.max(0, p.w * .5 - r);
    const rad = p.a * Math.PI / 180;
    const dx = Math.cos(rad) * halfSpan;
    const dy = Math.sin(rad) * halfSpan;
    return [
      { x: p.x - dx, y: p.y - dy, r },
      { x: p.x, y: p.y, r },
      { x: p.x + dx, y: p.y + dy, r }
    ];
  }

  function stepPhysics(now) {
    physFrame = 0;
    if (!arenaW || !arenaH || !pillsDropped) return;
    const dt = clamp((now - physLast) / 1000, .001, .033);
    physLast = now;

    const gravity = 1550;
    let energy = 0;
    let anyDragged = false;

    for (const p of pills) {
      if (p.drag) {
        anyDragged = true;
        const dx = p.drag.tx - p.x;
        const dy = p.drag.ty - p.y;
        p.vx = dx * 22;
        p.vy = dy * 22;
        p.x += dx * .42;
        p.y += dy * .42;
        p.a += (clamp(p.vx * .02, -22, 22) - p.a) * .18;
        p.va = 0;
        continue;
      }
      p.vy += gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.a += p.va * dt;
      p.vx *= .992;
      p.vy *= .995;
      p.va *= .92;
    }

    // Resolve pill-to-pill capsule collisions (3 sub-iterations for crisp stacking)
    for (let iter = 0; iter < 3; iter++) {
      for (let i = 0; i < pills.length; i++) {
        for (let j = i + 1; j < pills.length; j++) {
          const A = pills[i], B = pills[j];
          const capsA = pillCaps(A), capsB = pillCaps(B);
          for (const ca of capsA) {
            for (const cb of capsB) {
              const dx = cb.x - ca.x;
              const dy = cb.y - ca.y;
              const minDist = ca.r + cb.r + 2;
              const d2 = dx * dx + dy * dy;
              if (d2 >= minDist * minDist || d2 < .0001) continue;
              const dist = Math.sqrt(d2);
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = minDist - dist;

              const wA = A.drag ? 0 : 1;
              const wB = B.drag ? 0 : 1;
              const wSum = wA + wB || 1;
              A.x -= nx * overlap * (wA / wSum);
              A.y -= ny * overlap * (wA / wSum);
              B.x += nx * overlap * (wB / wSum);
              B.y += ny * overlap * (wB / wSum);

              const rvx = B.vx - A.vx;
              const rvy = B.vy - A.vy;
              const vn = rvx * nx + rvy * ny;
              if (vn < 0) {
                const restitution = .40;
                const imp = -(1 + restitution) * vn / wSum;
                A.vx -= imp * nx * wA;
                A.vy -= imp * ny * wA;
                B.vx += imp * nx * wB;
                B.vy += imp * ny * wB;
                // Lively rotational kick from off-center impact
                const torque = (nx * (ca.y - A.y) - ny * (ca.x - A.x)) * imp * .065;
                if (wA) A.va = clamp(A.va - torque, -260, 260);
                if (wB) B.va = clamp(B.va + torque, -260, 260);
              }
            }
          }
        }
      }

      // Arena walls & floor bounds
      for (const p of pills) {
        if (p.drag) continue;
        const rad = p.a * Math.PI / 180;
        const extX = Math.abs(Math.cos(rad)) * (p.w * .5) + Math.abs(Math.sin(rad)) * (p.h * .5);
        const extY = Math.abs(Math.sin(rad)) * (p.w * .5) + Math.abs(Math.cos(rad)) * (p.h * .5);
        const minX = extX, maxX = Math.max(extX, arenaW - extX);
        const maxY = Math.max(extY, arenaH - extY);

        if (p.x < minX) { p.x = minX; p.vx = Math.abs(p.vx) * .35; }
        else if (p.x > maxX) { p.x = maxX; p.vx = -Math.abs(p.vx) * .35; }

        if (p.y > maxY) {
          p.y = maxY;
          if (Math.abs(p.vy) > 45) p.vy = -Math.abs(p.vy) * .34;
          else p.vy = 0;
          p.vx *= .84;
          p.va *= .80;
          // Gently level steeply tilted pills resting on the floor
          if (Math.abs(p.a) > 18) p.a *= .91;
        }
        // Keep angle sane
        p.a = clamp(p.a, -65, 65);
      }
    }

    for (const p of pills) {
      if (!p.drag) energy += Math.hypot(p.vx, p.vy) + Math.abs(p.va);
    }

    renderPills();

    if (anyDragged || energy > 18) {
      settleFrames = 0;
      physFrame = requestAnimationFrame(stepPhysics);
    } else if (++settleFrames < 20) {
      physFrame = requestAnimationFrame(stepPhysics);
    }
  }

  for (const p of pills) {
    p.el.addEventListener('pointerdown', event => {
      if (event.button !== 0 || reducedQuery.matches) return;
      event.preventDefault();
      const rect = arena.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      p.drag = { id: event.pointerId, ox: px - p.x, oy: py - p.y, tx: p.x, ty: p.y };
      p.el.classList.add('is-dragging');
      p.el.setPointerCapture(event.pointerId);
      wakePhysics();
    });
    p.el.addEventListener('pointermove', event => {
      if (!p.drag || p.drag.id !== event.pointerId) return;
      const rect = arena.getBoundingClientRect();
      p.drag.tx = clamp(event.clientX - rect.left - p.drag.ox, 10, arenaW - 10);
      p.drag.ty = clamp(event.clientY - rect.top - p.drag.oy, -40, arenaH - 10);
      wakePhysics();
    });
    const endDrag = event => {
      if (!p.drag || p.drag.id !== event.pointerId) return;
      p.vx = clamp(p.vx, -1250, 1250);
      p.vy = clamp(p.vy, -1250, 1250);
      p.drag = null;
      p.el.classList.remove('is-dragging');
      if (p.el.hasPointerCapture(event.pointerId)) p.el.releasePointerCapture(event.pointerId);
      wakePhysics();
    };
    p.el.addEventListener('pointerup', endDrag);
    p.el.addEventListener('pointercancel', endDrag);
  }

  // ---------------------------------------------------------------------------
  // Scroll-Driven Card Morph (Stacked Deck -> Diagonal Fan -> Docked 3x2 Grid)
  // ---------------------------------------------------------------------------
  function syncMode() {
    const nextStatic = compactQuery.matches || reducedQuery.matches;
    if (nextStatic !== isStatic) {
      isStatic = nextStatic;
      if (isStatic) {
        stage.dataset.docked = 'true';
        cards.forEach((card, i) => {
          card.style.removeProperty('width');
          card.style.removeProperty('height');
          card.style.removeProperty('transform');
          slots[i].append(card);
        });
      } else {
        cards.forEach(card => cardsLayer.append(card));
      }
    }
    measureLayout();
    updateScroll();
  }

  function measureLayout() {
    measureArena();
    if (isStatic) return;
    const sRect = stage.getBoundingClientRect();
    stageW = sRect.width;
    stageH = sRect.height;
    slotBoxes = slots.map(slot => {
      const r = slot.getBoundingClientRect();
      return {
        x: r.left - sRect.left,
        y: (r.top - sRect.top) - lastDockY,
        w: r.width,
        h: r.height,
        cx: (r.left - sRect.left) + r.width * .5,
        cy: ((r.top - sRect.top) - lastDockY) + r.height * .5
      };
    });
    cards.forEach((card, i) => {
      const box = slotBoxes[i];
      if (!box || !box.w) return;
      card.style.width = box.w.toFixed(2) + 'px';
      card.style.height = box.h.toFixed(2) + 'px';
    });
  }

  const deckAngles = [-6, -3.6, -1.2, 1.2, 3.6, 6];
  const fanAngles = [-6.5, -3.2, 4.2, -4.2, 5.2, -3.5];

  function updateScroll() {
    scrollFrame = 0;
    if (isStatic || !stageW || !slotBoxes.length) return;
    const tRect = track.getBoundingClientRect();
    const travel = Math.max(1, tRect.height - stageH);
    const p = clamp(-tRect.top / travel, 0, 1);

    // Statement sits crisp & unobstructed on entry, softens slightly as deck rises onto it, then fades out into Stage 3
    const deckArrive = easeInOut((p - .12) / .14);
    const introExit = easeInOut((p - .52) / .18);
    const introOpacity = (1 - .18 * deckArrive) * (1 - introExit);
    const introY = -34 * introExit;
    const introScale = 1 - .016 * deckArrive - .034 * introExit;
    stage.style.setProperty('--intro-opacity', introOpacity.toFixed(3));
    stage.style.setProperty('--intro-y', introY.toFixed(1) + 'px');
    stage.style.setProperty('--intro-scale', introScale.toFixed(3));

    // Docked 2-column showcase fades in cleanly between p=0.60 and p=0.82
    const dockIn = easeOut((p - .60) / .22);
    lastDockY = (1 - dockIn) * 28;
    stage.style.setProperty('--dock-opacity', dockIn.toFixed(3));
    stage.style.setProperty('--dock-y', lastDockY.toFixed(2) + 'px');

    const docked = p >= .86;
    stage.dataset.docked = docked ? 'true' : 'false';
    // Keep rising/stacked deck pure visual art; fade card captions in smoothly as cards fan out
    const infoOpacity = easeOut((p - .25) / .14);
    stage.style.setProperty('--card-info-opacity', infoOpacity.toFixed(3));
    if (p >= .78 && !pillsDropped) dropPills();
    else if (p < .48 && pillsDropped) resetPills();

    // 4-beat continuous card choreography:
    // Pose A (below statement) -> Pose B (rises onto center of statement) -> Pose C (diagonal fan + dwell) -> Pose D (docked 3x2)
    for (let i = 0; i < cards.length; i++) {
      const box = slotBoxes[i];
      const u = i / (cards.length - 1);

      // Pose A: Compact deck poised symmetrically below the unbroken 3-line statement (balanced vertical centering)
      const pAx = stageW * .5 + (i - 2.5) * Math.min(7, stageW * .0055);
      const pAy = stageH * .68 + Math.abs(i - 2.5) * 1.6;
      const pAr = deckAngles[i] * .9;
      const pAs = .56;

      // Pose B: Deck smoothly rises into the exact optical center of the statement
      const pBx = stageW * .5 + (i - 2.5) * Math.min(9, stageW * .007);
      const pBy = stageH * .395 + Math.abs(i - 2.5) * 1.6;
      const pBr = deckAngles[i] * 1.15;
      const pBs = .65;

      // Pose C: Diagonal cascading fan across the viewport
      const pCx = stageW * (.13 + u * .74);
      const pCy = stageH * (.29 + u * .39 + (i % 2 ? -.024 : .024));
      const pCr = fanAngles[i];
      const pCs = 1.06;

      // Pose D: Exact docked slot inside right 3x2 showcase bezel
      const pDx = box.cx;
      const pDy = box.cy + lastDockY;
      const pDr = 0;
      const pDs = 1;

      let cx, cy, rot, sc;
      if (p <= .22) {
        const lag = i * .004;
        const t = easeInOut((p - (.02 + lag)) / (.20 - lag));
        cx = lerp(pAx, pBx, t);
        cy = lerp(pAy, pBy, t);
        rot = lerp(pAr, pBr, t);
        sc = lerp(pAs, pBs, t);
      } else if (p <= .44) {
        const t = easeInOut((p - .22) / .22);
        cx = lerp(pBx, pCx, t);
        cy = lerp(pBy, pCy, t);
        rot = lerp(pBr, pCr, t);
        sc = lerp(pBs, pCs, t);
      } else if (p <= .55) {
        const drift = (p - .44) / .11;
        cx = pCx;
        cy = pCy - drift * 8;
        rot = pCr;
        sc = pCs;
      } else {
        const stagger = i * .012;
        const t = easeInOut((p - (.55 + stagger)) / .25);
        cx = lerp(pCx, pDx, t);
        cy = lerp(pCy - 8, pDy, t);
        rot = lerp(pCr, pDr, t);
        sc = lerp(pCs, pDs, t);
      }

      const tx = cx - box.w * .5;
      const ty = cy - box.h * .5;
      cards[i].style.transform = `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
    }
  }

  function queueScroll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
  }

  // Drop pills when visible on mobile/reduced-motion
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && isStatic && !pillsDropped) {
      measureArena();
      dropPills();
    }
  }, { threshold: .2 }).observe(arena);

  new ResizeObserver(() => {
    measureLayout();
    updateScroll();
  }).observe(stage);

  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', () => { measureLayout(); queueScroll(); });
  compactQuery.addEventListener('change', syncMode);
  reducedQuery.addEventListener('change', syncMode);
  document.fonts?.ready.then(() => { measureLayout(); queueScroll(); });

  syncMode();
})();
