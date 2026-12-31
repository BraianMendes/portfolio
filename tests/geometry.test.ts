import { describe, expect, it } from "vitest";

import { circuits, lattice } from "@/components/geometry/lattice";

describe("Refined geometry", () => {
  it.each([
    [320, 720],
    [1366, 768],
    [3840, 2160],
  ])("keeps light on connected edges at %i by %i", (width, height) => {
    const grid = lattice(width, height, 54);
    const routes = circuits(grid, 42);

    expect(routes).toEqual(circuits(grid, 42));
    expect(routes.length).toBeLessThanOrEqual(14);
    for (const { points } of routes) {
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1],
          b = points[i];

        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeCloseTo(54);
      }
    }
  });
});
