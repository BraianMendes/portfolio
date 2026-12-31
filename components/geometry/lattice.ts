export type Point = { x: number; y: number };

export function lattice(width: number, height: number, step: number) {
  const rise = (step * Math.sqrt(3)) / 2;
  const columns = Math.ceil(width / step);
  const rows = Math.ceil(height / rise);

  function at(column: number, row: number): Point {
    return {
      x: (column + (Math.abs(row % 2) ? 0.5 : 0)) * step,
      y: row * rise,
    };
  }

  // Every edge is drawn once, including triangles that straddle the viewport.
  let path = "";

  for (let row = -1; row <= rows; row++) {
    const { x, y } = at(-1, row);

    path += `M${x} ${y}h${(columns + 2) * step}`;
    for (let col = -1; col <= columns; col++) {
      const p = at(col, row);

      path += `M${p.x - step / 2} ${y + rise}l${step / 2} ${-rise}l${step / 2} ${rise}`;
    }
  }

  return { path, at, rows, columns };
}

// Stable for a visit, including when resizing or navigating between sections.
export function circuits(grid: ReturnType<typeof lattice>, seed: number) {
  let state = seed;

  function random() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;

    return state / 4294967296;
  }

  const { at, rows, columns } = grid;
  const count = Math.max(4, Math.min(14, Math.ceil((rows * columns) / 35)));

  return Array.from({ length: count }, (_, i) => {
    const fromRight = i % 2 === 1;
    let col = fromRight ? columns : 0;
    let row = Math.floor(
      ((Math.floor(i / 2) + 0.25 + random() * 0.5) * rows) /
        Math.ceil(count / 2),
    );
    const points = [at(col, row)];
    const length = Math.min(
      3 + Math.floor(random() * 5),
      Math.ceil(columns * 0.43),
    );

    for (let j = 0; j < length; j++) {
      const direction = random();
      const dy = direction < 0.42 ? 0 : direction < 0.71 ? -1 : 1;

      if (!dy || row + dy < 0 || row + dy >= rows) {
        col += fromRight ? -1 : 1;
      } else {
        col += (row % 2) - (fromRight ? 1 : 0);
        row += dy;
      }
      points.push(at(col, row));
    }

    return { points, offset: random(), period: 7 + random() * 8 };
  });
}
