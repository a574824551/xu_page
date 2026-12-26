(() => {
  const svgNS = 'http://www.w3.org/2000/svg';
  const segments = 8;
  const radians = Math.PI / 180;

  window.createStoryRibbon = function createStoryRibbon(rig) {
    const strap = rig.querySelector('.story-strap');
    const ring = rig.querySelector('.story-ring');
    const fold = rig.querySelector('.story-webbing-fold');
    const swivel = rig.querySelector('.story-swivel');
    const tether = rig.querySelector('.story-tether');
    const tetherCore = rig.querySelector('.story-tether-core');
    const knot = rig.querySelector('.story-tether-knot');
    const markings = rig.querySelector('.story-stitching');
    const marks = [];
    const nodes = Array.from({ length: segments + 1 }, () => ({
      x: 0, y: 0, oldX: 0, oldY: 0, vx: 0, vy: 0, twist: 0, spin: 0
    }));
    const points = Array.from({ length: segments * 5 + 1 }, () => ({
      x: 0, y: 0, distance: 0, angle: 0, twist: 0, face: 1, ink: 1
    }));
    let badgeWidth = 231;
    let last = null;
    let quietTime = 0;
    let sleeping = false;
    let tipTwist = 0;

    // The source is black woven tape. A fine selvage catches just a little light.
    strap.setAttribute('fill', '#020104');
    strap.setAttribute('stroke', 'none');
    strap.setAttribute('fill-rule', 'evenodd');
    const edge = document.createElementNS(svgNS, 'path');
    edge.setAttribute('fill', 'none');
    edge.setAttribute('stroke', '#242028');
    edge.setAttribute('opacity', '.40');
    edge.setAttribute('stroke-linecap', 'round');
    strap.after(edge);
    const paintSurface = window.createWebbingSurface(strap, edge);
    markings.replaceChildren();

    function resize(width) {
      if (!Number.isFinite(width) || width <= 0 || (width === badgeWidth && last)) return;
      badgeWidth = width;
      last = null;
      sleeping = false;
    }

    function lineUp(startX, startY, endX, endY, rest) {
      const dx = endX - startX, dy = endY - startY;
      const length = Math.hypot(dx, dy);
      const bow = slackBow(dx, length, rest);
      for (let i = 0; i <= segments; i++) {
        const node = nodes[i];
        const f = i / segments;
        const offset = bow * Math.sin(Math.PI * f);
        node.x = startX + dx * f - offset * dy;
        node.y = startY + dy * f + offset * dx;
        node.vx = node.vy = 0;
        node.twist = f * tipTwist;
        node.spin = 0;
      }
    }

    // Extra length buckles broadside to the chord. Gravity selects the low
    // side; a slight bias breaks the symmetry of a perfectly vertical lift.
    function slackBow(dx, length, rest) {
      const excess = Math.sqrt(Math.max(0, (rest - length) * (rest + length)));
      return .48 * excess * Math.tanh(.85 + 5 * dx / rest) / Math.max(1, length);
    }

    function advanceTwist(step, tension) {
      nodes[segments].twist = tipTwist;
      const coupling = (32 + 12 * tension) ** 2;
      const damping = Math.exp(-13 * step);
      for (let i = 1; i < segments; i++) {
        const p = nodes[i];
        const gradient = nodes[i - 1].twist + nodes[i + 1].twist - 2 * p.twist;
        p.spin = (p.spin + gradient * coupling * step) * damping;
      }
      let residual = 0;
      for (let i = 1; i < segments; i++) {
        const p = nodes[i];
        p.twist += p.spin * step;
        residual = Math.max(residual, Math.abs(p.spin) * .1, Math.abs(p.twist - i / segments * tipTwist));
      }
      return residual;
    }

    function advance(ax, ay, bx, by, rest, step) {
      const dx = bx - ax;
      const dy = by - ay;
      const direct = Math.hypot(dx, dy);
      const span = Math.max(rest, direct) / segments;
      const tension = Math.min(1, direct / rest);
      const bow = slackBow(dx, direct, rest);
      const damping = Math.exp(-step * 13);
      nodes[0].x = ax;
      nodes[0].y = ay;
      nodes[segments].x = bx;
      nodes[segments].y = by;

      for (let i = 1; i < segments; i++) {
        const p = nodes[i];
        const f = i / segments;
        p.oldX = p.x;
        p.oldY = p.y;
        // Air drag and gentle bending resistance keep the middle of the tape behind
        // the clasp. Slack can bow under gravity before the length constraint catches it.
        const stiffness = 14 + 26 * tension * tension;
        const gravity = badgeWidth * (1 - Math.pow(tension, 4)) * 7;
        const offset = bow * Math.sin(Math.PI * f);
        const bendX = nodes[i-1].x + nodes[i+1].x - 2 * p.x;
        const bendY = nodes[i-1].y + nodes[i+1].y - 2 * p.y;
        p.vx = (p.vx + ((ax + f * dx - offset * dy - p.x) * stiffness + 230 * bendX) * step) * damping;
        p.vy = (p.vy + ((ay + f * dy + offset * dx - p.y) * stiffness + 230 * bendY + gravity) * step) * damping;
      }
      for (let i = 1; i < segments; i++) {
        const p = nodes[i];
        p.x += p.vx * step;
        p.y += p.vy * step;
      }

      // Preserve the tape's length when the ends approach. Reduced compression
      // stiffness lets a bend form instead of kicking the clasp sideways.
      for (let pass = 0; pass < 5; pass++) {
        for (let j = 0; j < segments; j++) {
          const i = pass % 2 ? segments - 1 - j : j;
          const a = nodes[i], b = nodes[i + 1];
          const sx = b.x - a.x, sy = b.y - a.y;
          const length = Math.hypot(sx, sy);
          if (length < .001) continue;
          const factor = (1 - span / length) * (length < span ? .36 : 1);
          const left = i === 0 ? 0 : i + 1 === segments ? 1 : .5;
          a.x += sx * factor * left; a.y += sy * factor * left;
          b.x -= sx * factor * (1 - left); b.y -= sy * factor * (1 - left);
        }
      }

      const limit = 13 * badgeWidth;
      let fastest = 0;
      for (let i = 1; i < segments; i++) {
        const p = nodes[i];
        p.vx = Math.max(-limit, Math.min(limit, (p.x - p.oldX) / step));
        p.vy = Math.max(-limit, Math.min(limit, (p.y - p.oldY) / step));
        fastest = Math.max(fastest, Math.abs(p.vx), Math.abs(p.vy));
      }
      return fastest;
    }

    function paintRibbon(rest, unit) {
      const top = nodes[0], tip = nodes[segments];
      const dx = tip.x - top.x, dy = tip.y - top.y;
      const hanging = Math.max(0, Math.min(1, dy / rest));
      const strain = Math.max(0, Math.min(1, 2 * (Math.hypot(dx, dy) / rest - 1)));
      // A taut, broad tape retains some of its downward exit tangent under load.
      // Ease into that shape so a fold or a reversal can still travel up the tape.
      const tension = .96 * hanging * strain * strain * (3 - 2 * strain);
      for (let n = 0; n < points.length; n++) {
        const i = Math.min(segments - 1, Math.floor(n / 5));
        const t = n / 5 - i;
        const a = nodes[Math.max(0, i - 1)], b = nodes[i];
        const c = nodes[i + 1], d = nodes[Math.min(segments, i + 2)];
        const t2 = t * t, t3 = t2 * t;
        const h0 = 2 * t3 - 3 * t2 + 1, h1 = -2 * t3 + 3 * t2;
        const m0 = .43 * (t3 - 2 * t2 + t), m1 = .43 * (t3 - t2);
        const p = points[n];
        p.x = h0 * b.x + h1 * c.x + m0 * (c.x - a.x) + m1 * (d.x - b.x);
        p.y = h0 * b.y + h1 * c.y + m0 * (c.y - a.y) + m1 * (d.y - b.y);
        const f = n / (points.length - 1);
        const end = 1 - f;
        p.x -= .82 * hanging * (p.x - top.x) * end * end;
        // This Hermite bow shares the two physical pins. The upper tangent
        // follows the pull less than the lower tangent near the moving clasp.
        const tautX = top.x + dx * f * (1 - end * (.51 * end + .41 * f));
        p.x += (tautX - p.x) * tension;
        p.y += (top.y + dy * f - p.y) * tension;
        const prev = points[Math.max(0, n - 1)];
        p.distance = n ? prev.distance + Math.hypot(p.x - prev.x, p.y - prev.y) : 0;
        p.twist = b.twist + (c.twist - b.twist) * t;
      }
      // The slot holds the tape flat. Let it take up the free curve over the first band-width.
      const exitLength = 28 * unit;
      for (let i = 1; i < points.length; i++) {
        const p = points[i], prev = points[i - 1];
        if (p.distance < exitLength) {
          const t = p.distance / exitLength;
          const bend = t * t * (3 - 2 * t);
          p.x = top.x + (p.x - top.x) * bend;
          p.y = top.y + p.distance + (p.y - top.y - p.distance) * bend;
        }
        p.distance = prev.distance + Math.hypot(p.x - prev.x, p.y - prev.y);
      }
      for (let i = 0; i < points.length; i++) {
        const p = points[i], before = points[Math.max(0, i - 1)];
        const after = points[Math.min(points.length - 1, i + 1)];
        const dx = after.x - before.x, dy = after.y - before.y;
        p.angle = i === 0 ? Math.PI / 2 : Math.atan2(dy, dx);
      }
      paintSurface(points, unit, rest, Math.max(0, 1 - Math.hypot(dx, dy) / rest));

      const total = points[points.length - 1].distance;
      const pitch = 69 * unit;
      // Register the print from the sewn end; more tape enters at the top.
      const spacing = pitch * Math.max(.90, Math.min(1, total / rest));
      const markCount = Math.floor(total / spacing + .5);
      const first = total - (markCount - .5) * spacing;
      let markIndex = 0, j = 1;
      for (; markIndex < markCount; markIndex++) {
        const s = first + markIndex * spacing;
        while (j < points.length - 1 && points[j].distance < s) j++;
        const a = points[j - 1], b = points[j];
        const t = (s - a.distance) / Math.max(.001, b.distance - a.distance);
        const x = a.inkX + (b.inkX - a.inkX) * t, y = a.inkY + (b.inkY - a.inkY) * t;
        const angle = Math.atan2(b.inkY - a.inkY, b.inkX - a.inkX) / radians - 90;
        let mark = marks[markIndex];
        if (!mark) {
          mark = document.createElementNS(svgNS, 'image');
          mark.setAttribute('href', 'assets/story/lanyard-mark.svg?v=xjh');
          mark.setAttribute('x', '-9.5'); mark.setAttribute('y', '-5');
          mark.setAttribute('width', '19'); mark.setAttribute('height', '10');
          markings.append(mark);
          marks.push(mark);
        }
        mark.removeAttribute('display');
        const ink = a.ink + (b.ink - a.ink) * t;
        const opacity = Math.max(0, Math.min(1, (s / unit - 8) / 6)) * Math.min(1, Math.abs(ink) * 5);
        mark.setAttribute('opacity', (ink < 0 ? .18 * opacity : opacity).toFixed(3));
        mark.setAttribute('transform', 'translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ') rotate(' +
          angle.toFixed(2) + ') scale(' + (unit * ink).toFixed(4) + ' ' + unit.toFixed(4) + ')');
      }
      for (; markIndex < marks.length; markIndex++) marks[markIndex].setAttribute('display', 'none');
    }

    function paintHardware(x, y, yaw, unit) {
      // The top bar follows the rendered tape tangent, even while the card stays upright.
      const tip = points[points.length - 1];
      const tx = Math.cos(tip.angle), ty = Math.sin(tip.angle);
      const ringWidth = .20 + .80 * tip.face;
      const swivelWidth = .55 + .45 * Math.abs(Math.cos(yaw * radians));
      ring.setAttribute('transform', 'translate(' + tip.x + ' ' + tip.y + ') rotate(' +
        (tip.angle / radians - 90) + ') scale(' + unit * ringWidth + ' ' + unit + ')');
      fold.setAttribute('transform', 'scale(' + tip.face / ringWidth + ' 1)');

      const jointX = tip.x + 21 * unit * tx, jointY = tip.y + 21 * unit * ty;
      const length = Math.hypot(x - jointX, y - jointY) || 1;
      const cx = (x - jointX) / length, cy = (y - jointY) / length;
      swivel.setAttribute('transform', 'translate(' + jointX + ' ' + jointY + ') rotate(' +
        (Math.atan2(cy, cx) / radians - 90) + ') scale(' + unit * swivelWidth + ' ' + unit + ')');

      // The pendant cord pivots independently at the bottom of the steel ring.
      const sx = jointX + 8.5 * unit * cx, sy = jointY + 8.5 * unit * cy;
      const bow = 3.6 * unit * swivelWidth;
      const midX = (sx + x) / 2 + cy * bow, midY = (sy + y) / 2 - cx * bow;
      const cordPath = 'M' + sx + ' ' + sy + ' Q' + midX + ' ' + midY + ' ' + x + ' ' + y;
      tether.setAttribute('d', cordPath);
      tetherCore.setAttribute('d', cordPath);
      tether.setAttribute('stroke-width', 4.9 * unit);
      tetherCore.setAttribute('stroke-width', 4.1 * unit);
      knot.setAttribute('cx', x);
      knot.setAttribute('cy', y);
      knot.setAttribute('r', 3.5 * unit);
    }

    function render(pose, elapsed = 1 / 60, reset = false) {
      const { anchorX: ax, anchorY: ay, x, y, roll, yaw, restLength, held = false } = pose;
      if (pose.width && pose.width !== badgeWidth) resize(pose.width);
      const unit = badgeWidth / 231;
      const hardwareLength = 90 * unit;
      const rest = Math.max(1, restLength + 78 * unit - hardwareLength);
      const angle = radians * roll;
      const dx = x - ax, dy = y - ay, stretch = Math.hypot(dx, dy) || 1;
      const axisX = -.72 * Math.sin(angle) + .28 * dx / stretch;
      const axisY = .72 * Math.cos(angle) + .28 * dy / stretch;
      const scale = hardwareLength / Math.hypot(axisX, axisY);
      const bx = x - axisX * scale, by = y - axisY * scale;
      const dt = Math.max(.001, Math.min(.05, elapsed || 1 / 60));

      const changed = !last || last.held !== held || Math.abs(last.ax-ax) + Math.abs(last.ay-ay) +
        Math.abs(last.bx-bx) + Math.abs(last.by-by) + Math.abs(last.yaw-yaw) +
        Math.abs(last.roll-roll) > .009;
      if (sleeping && !changed && !reset) return;
      if (changed) { quietTime = 0; sleeping = false; }
      else quietTime += dt;

      // The swivel transfers part of the card's angular travel to the sewn
      // end. Once released it slips, so a 360-degree throw cannot leave a kink.
      const turn = last ? (yaw - last.yaw) * radians : 0;
      const delta = Math.atan2(Math.sin(turn), Math.cos(turn)) * .90;
      let fastest = 0, twistResidual = 0;
      if (!last || reset) {
        tipTwist = held ? Math.max(-2.58, Math.min(2.58, tipTwist + delta)) : 0;
        lineUp(ax, ay, bx, by, rest);
        sleeping = true;
      } else {
        const steps = Math.max(1, Math.ceil(dt * 120));
        for (let i = 1; i <= steps; i++) {
          const f = i / steps;
          const step = dt / steps;
          tipTwist = Math.max(-2.58, Math.min(2.58, tipTwist + delta / steps));
          if (!held) tipTwist *= Math.exp(-3.7 * step);
          twistResidual = advanceTwist(step, Math.min(1, Math.hypot(bx - ax, by - ay) / rest));
          fastest = advance(last.ax + (ax-last.ax)*f, last.ay + (ay-last.ay)*f,
            last.bx + (bx-last.bx)*f, last.by + (by-last.by)*f, rest, step);
        }
        const neutral = Math.abs(bx - ax) < unit && Math.abs(by - ay - rest) < 2 * unit;
        const twistSettled = twistResidual < .008 && (held || Math.abs(tipTwist) < .008);
        if (twistSettled && neutral && quietTime > .22 && fastest < unit * 8) {
          if (!held) tipTwist = 0;
          lineUp(ax, ay, bx, by, rest);
          sleeping = true;
        } else if (twistSettled && quietTime > .4 && fastest < unit * .22) sleeping = true;
      }
      paintRibbon(rest, unit);
      paintHardware(x, y, yaw, unit);
      last = { ax, ay, bx, by, roll, yaw, held };
    }

    return { resize, render, settled: () => sleeping };
  };
})();
