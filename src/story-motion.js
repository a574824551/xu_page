(() => {
  // Poses sampled at the eyelet, in reference pixels relative to its resting
  // position. Keeping the pivot here lets the clasp stay attached during a spin.
  const entrance = [
    [0, 245, -318, -149], [.13, 133, -226, -142], [.22, 36, -111, -129],
    [.35, -34, -144, -107], [.42, -74, -141, -89], [.55, -84, -98, -71],
    [.62, -64, -58, -47], [.75, -20, -29, -19], [.85, 37, -31, 10],
    [.95, 52, -27, 17], [1.02, 40, -10, 16], [1.15, 0, -17, 3],
    [1.25, -35, -12, -8], [1.35, -32, -7, -7], [1.47, -4, 0, 3],
    [1.55, 6, 1, 7], [1.69, 1, -2, 4], [1.89, -13, -1, -3],
    [2.03, -2, 0, 0], [2.15, 4, 0, 2], [2.36, -2, 0, -1], [2.63, 0, 0, 0]
  ];
  const throwArc = [
    [0, -307, 34, 0], [.033, -265, 26, 20], [.066, -156, -1, 57],
    [.133, -28, -108, 94], [.2, 49, -181, 123], [.266, 83, -227, 139],
    [.333, 103, -248, 150], [.400, 118, -250, 154], [.466, 134, -224, 165],
    [.533, 129, -192, 173], [.600, 94, -173, 189], [.666, 64, -157, 203],
    [.733, 31, -144, 220], [.800, 11, -136, 237], [.866, 0, -121, 252],
    [.933, 3, -96, 273], [1, 14, -68, 295], [1.066, 35, -41, 321],
    [1.133, 62, -15, 342], [1.200, 80, -2, 356], [1.333, 32, -32, 353],
    [1.466, -1, -20, 350], [1.600, 15, 4, 358], [1.666, 17, 0, 362],
    [1.733, 21, -6, 361], [1.800, -5, 0, 360], [1.866, -24, 2, 359],
    [1.933, -36, -1, 359], [2, -35, -3, 360], [2.133, -11, 4, 361],
    [2.200, -5, -2, 360], [2.40, -9, 0, 360], [2.73, 5, 1, 360],
    [3, 1, 0, 360], [3.24, 0, 0, 360]
  ];
  const twist = [
    [0, 0], [.22, 8], [.55, 15], [.86, 22], [1.166, 42], [1.333, 61],
    [1.500, 88], [1.633, 125], [1.766, 167], [1.800, 180],
    [1.933, 230], [2.033, 270], [2.133, 305], [2.233, 333],
    [2.333, 360], [2.54, 377], [2.72, 366], [2.94, 354], [3.24, 360]
  ];

  // Shape-preserving cubic tangents give continuous velocity and keep extrema
  // at their measured timestamps, including the short reversal at the apex.
  function curve(rows) {
    const slopes = rows.map((row, i) => row.map((value, k) => {
      if (k === 0 || i === 0 || i === rows.length - 1) return 0;
      const left = (value - rows[i - 1][k]) / (row[0] - rows[i - 1][0]);
      const right = (rows[i + 1][k] - value) / (rows[i + 1][0] - row[0]);
      return left * right > 0 ? 2 * left * right / (left + right) : 0;
    }));
    return time => {
      let i = 0;
      while (i + 2 < rows.length && time > rows[i + 1][0]) i++;
      const a = rows[i], b = rows[i + 1], duration = b[0] - a[0];
      const t = Math.max(0, Math.min(1, (time - a[0]) / duration));
      return a.slice(1).map((value, k) => {
        const j = k + 1, mix = t * t * (3 - 2 * t);
        return value + (b[j] - value) * mix + duration * t * (1 - t) *
          ((1 - t) * slopes[i][j] - t * slopes[i + 1][j]);
      });
    };
  }
  window.storyMotion = { entrance: curve(entrance), arc: curve(throwArc), twist: curve(twist) };
})();
