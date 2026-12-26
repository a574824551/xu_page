(() => {
  const svgNS = 'http://www.w3.org/2000/svg';
  const across = 5;
  const tones = 18;
  const slices = 2;
  const mix = (a, b, t) => a + (b - a) * t;
  const limit = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const angleDelta = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
  const coordinate = (x, y) => x.toFixed(2) + ',' + y.toFixed(2);

  window.createWebbingSurface = function createWebbingSurface(strap, edge) {
    // Adjacent cells with similar illumination share a path. The two depth
    // groups let the free end overlap the length of the band during a throw.
    const layers = [];
    const shapes = [];
    const x = [], y = [], z = [], xy = [], left = [], right = [];
    const group = document.createElementNS(svgNS, 'g');
    group.setAttribute('class', 'story-fabric');
    group.setAttribute('stroke-linejoin', 'round');
    strap.after(group);
    for (let i = 0; i < slices * tones; i++) {
      const path = document.createElementNS(svgNS, 'path');
      const light = Math.round((i % tones) * 3);
      const color = 'rgb(' + (3 + light) + ',' + (2 + light) + ',' + (5 + light) + ')';
      path.setAttribute('fill', color);
      path.setAttribute('stroke', color);
      group.append(path);
      layers.push(path);
      shapes.push('');
    }

    return function paint(points, unit, rest, slack) {
      const half = 11.7 * unit;
      const last = points.length - 1;
      const rows = last * 2 + 1;
      // Fold spacing in material coordinates, tied to the width of the tape.
      const waves = limit(rest / (half * 5.5), 1, 10);
      let active = false;
      shapes.fill('');
      for (let r = 0; r < rows; r++) {
        const index = Math.floor(r / 2);
        const a = points[index], b = points[Math.min(last, index + 1)];
        const t = (r % 2) / 2;
        const f = r / (rows - 1);
        const cx = mix(a.x, b.x, t), cy = mix(a.y, b.y, t);
        const angle = a.angle + angleDelta(a.angle, b.angle) * t;
        const nx = -Math.sin(angle), ny = Math.cos(angle);
        const twist = mix(a.twist, b.twist, t);
        const cosine = Math.cos(twist), sine = Math.sin(twist);
        const prev = points[Math.max(0, index - 1)];
        const next = points[Math.min(last, index + 1)];
        const span = Math.max(half * .18, next.distance - prev.distance);
        const bend = angleDelta(prev.angle, next.angle) * half / span;
        const shear = (next.twist - prev.twist) * half / span;

        // On the inside of a bend there is surplus edge length. Shear skews
        // the compression axis across the weave and produces an oblique ridge.
        const seam = Math.min(1, f * 22, (1 - f) * 22);
        const stress = seam * limit(slack * .94 + Math.abs(bend) * 2.4 + Math.abs(shear) * 2.2, 0, 1);
        const skewForce = bend + .85 * shear;
        const skew = skewForce / (.14 + Math.abs(skewForce));
        const inner = bend / (.17 + Math.abs(bend));
        const phase = f * waves + .19 * Math.sin(f * 8.1);
        const envelope = Math.sin(Math.PI * f);
        let lo = Infinity, hi = -Infinity;
        for (let k = 0; k < across; k++) {
          const u = 2 * k / (across - 1) - 1;
          // A short convex fold and the shallow valley alongside it. The
          // uneven spacing stays in the same material when the clasp moves.
          const cycles = phase + u * (.08 + .23 * skew) + .07 * u * u;
          const d = cycles - Math.round(cycles);
          const peak = Math.exp(-d * d * 52);
          const valley = Math.exp(-Math.pow((d - .19) / .17, 2));
          const fold = half * stress * (.53 * peak - .16 * valley) * (1 + .48 * u * inner);
          const crown = half * (1 - u * u) * envelope * (.055 * Math.abs(sine) + .08 * stress);
          const depth = fold + crown;
          const cross = half * u * cosine - depth * sine;
          const j = r * across + k;
          x[j] = cx + nx * cross;
          y[j] = cy + ny * cross;
          z[j] = half * u * sine + depth * cosine;
          xy[j] = coordinate(x[j], y[j]);
          lo = Math.min(lo, cross);
          hi = Math.max(hi, cross);
        }
        // A real edge retains the thickness of both layers of yarn at 90°.
        const thickness = half * .054 * Math.abs(sine);
        lo -= thickness;
        hi += thickness;
        left[r] = coordinate(cx + nx * hi, cy + ny * hi);
        right[r] = coordinate(cx + nx * lo, cy + ny * lo);
        if (r % 2 === 0) {
          a.face = (hi - lo) / (2 * half);
          a.ink = cosine;
          const center = r * across + (across - 1) / 2;
          a.inkX = x[center];
          a.inkY = y[center];
        }
        if (stress > .025 || Math.abs(sine) > .025 || cosine < 0) active = true;
      }

      let reverseEdge = '';
      for (let r = rows - 1; r >= 0; r--) reverseEdge += 'L' + right[r];
      strap.setAttribute('d', 'M' + left.join('L') + reverseEdge + 'Z');
      edge.setAttribute('d', 'M' + right.join('L'));
      edge.setAttribute('stroke-width', Math.max(.35, unit * .6));
      if (!active) {
        group.setAttribute('display', 'none');
        return;
      }
      group.removeAttribute('display');
      group.setAttribute('stroke-width', Math.max(.25, .32 * unit));
      for (let r = 0; r < rows - 1; r++) {
        const layer = r < (rows - 1) / 2 ? 0 : tones;
        for (let k = 0; k < across - 1; k++) {
          const i = r * across + k, j = i + across;
          // Cross the cell diagonals to obtain its two-sided surface normal.
          const ax = x[j + 1] - x[i], ay = y[j + 1] - y[i], az = z[j + 1] - z[i];
          const bx = x[j] - x[i + 1], by = y[j] - y[i + 1], bz = z[j] - z[i + 1];
          const normalX = ay * bz - az * by;
          const normalY = az * bx - ax * bz;
          const normalZ = ax * by - ay * bx;
          const length = Math.hypot(normalX, normalY, normalZ) || 1;
          const back = normalZ > 0;
          const sign = back ? 1 : -1;
          const facing = Math.abs(normalZ) / length;
          const key = sign * (-.7 * normalX - .69 * normalY) / length;
          const light = limit(.20 * (1 - facing) + (back ? .10 : 0) +
            .22 * Math.abs(key) + .60 * Math.max(0, key), 0, 1);
          const tone = layer + Math.round(light * (tones - 1));
          shapes[tone] += 'M' + xy[i] + 'L' + xy[i + 1] + 'L' + xy[j + 1] + 'L' + xy[j] + 'Z';
        }
      }
      for (let i = 0; i < layers.length; i++) {
        if (shapes[i]) {
          layers[i].setAttribute('d', shapes[i]);
          layers[i].removeAttribute('display');
        } else layers[i].setAttribute('display', 'none');
      }
    };
  };
})();
