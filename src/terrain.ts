// Draw the same surface at build time and on slider input. Each open contour
// fills back to its baseline, hiding the lines behind the ridge.
export function contours(elevation: number) {
  return Array.from({ length: 68 }, (_, row) => {
    const v = row / 67;
    const points = [];
    for (let column = 0; column <= 96; column++) {
      const u = column / 96;
      const hill = (x: number, y: number, width: number) =>
        Math.exp(-(((u - x) / width) ** 2 + ((v - y) / (width * 1.25)) ** 2));
      const z = hill(0.64, 0.32, 0.19) + 0.65 * hill(0.25, 0.56, 0.16)
        + 0.52 * hill(0.76, 0.77, 0.16) + 0.22 * hill(0.49, 0.84, 0.15);
      const x = 12 + 352 * u + 136 * v;
      const y = 206 - 86 * u + 163 * v - z * elevation * 1.88;
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return `M${points.join(' ')}`;
  });
}
