import { circuits, lattice } from "./lattice";

// Paint the mesh only on resize. Moving light travels on a separate surface.
export function startGeometry(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");

  if (
    !context ||
    typeof Path2D === "undefined" ||
    typeof ResizeObserver === "undefined"
  )
    return;
  const ctx = context;
  const host = canvas.parentElement!;
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const seed = Math.floor(Math.random() * 4294967296);
  const layer = document.createElement("canvas");
  const background = layer.getContext("2d");

  if (!background) return;
  const staticContext = background;
  let mesh: Path2D;
  let routes: ReturnType<typeof circuits>;
  let frame = 0;
  let last = 0;
  let elapsed = 0;
  let interval = 1000 / 30;
  let pointer: { x: number; y: number } | undefined;

  function glow(x: number, y: number, radius: number, alpha: number) {
    const light = ctx.createRadialGradient(x, y, 0, x, y, radius);

    light.addColorStop(0, `rgba(35,144,255,${alpha})`);
    light.addColorStop(1, "rgba(0,104,255,0)");
    ctx.fillStyle = light;
    ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
  }

  function paint(time: number) {
    const c = ctx;

    c.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    // A single travelling highlight per path, with a quiet interval between pulses.
    for (const { points, offset, period } of routes) {
      const progress = ((time / period + offset) % 1) * 1.7;

      if (progress >= 1) continue;
      const distance = progress * (points.length - 1);
      const edge = Math.floor(distance);
      const a = points[edge];
      const b = points[edge + 1];
      const x = a.x + (b.x - a.x) * (distance - edge);
      const y = a.y + (b.y - a.y) * (distance - edge);
      const strength = Math.sin(progress * Math.PI);
      const beam = c.createLinearGradient(a.x, a.y, b.x, b.y);

      beam.addColorStop(0, "rgba(36,137,255,0)");
      beam.addColorStop(1, `rgba(72,166,255,${strength})`);
      c.strokeStyle = beam;
      c.lineWidth = 1.35;
      c.beginPath();
      c.moveTo(a.x, a.y);
      c.lineTo(x, y);
      c.stroke();
      glow(x, y, 16, strength * 0.65);
      c.fillStyle = `rgba(161,215,255,${strength})`;
      c.beginPath();
      c.arc(x, y, 1.9, 0, Math.PI * 2);
      c.fill();
    }

    if (pointer) {
      const { x, y } = pointer;

      c.save();
      c.beginPath();
      c.arc(x, y, 160, 0, 2 * Math.PI);
      c.clip();
      glow(x, y, 160, 0.18);
      const light = c.createRadialGradient(x, y, 0, x, y, 160);

      light.addColorStop(0, "rgba(65,163,255,0.77)");
      light.addColorStop(1, "rgba(65,163,255,0)");
      c.strokeStyle = light;
      c.lineWidth = 1;
      c.stroke(mesh);
      c.restore();
    }
  }

  function tick(now: number) {
    if (now - last >= interval - 0.5) {
      if (last) elapsed += Math.min(100, now - last);
      last = now;
      paint(elapsed / 1000);
    }
    frame = requestAnimationFrame(tick);
  }

  function motion() {
    cancelAnimationFrame(frame);
    last = 0;
    pointer = undefined;
    if (document.hidden || still.matches) {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

      return;
    }
    frame = requestAnimationFrame(tick);
  }

  function resize() {
    const w = host.clientWidth;
    const h = host.clientHeight;

    if (!w || !h) return;
    const compact = w < 768 || !fine.matches;
    const scale = Math.min(
      devicePixelRatio || 1,
      compact ? 1.25 : 1.5,
      Math.sqrt(2400000 / (w * h)),
    );

    interval = 1000 / (compact ? 18 : 30);
    const grid = lattice(
      w,
      h,
      Math.max(compact ? 58 : 54, Math.ceil(Math.sqrt((w * h) / 950))),
    );

    mesh = new Path2D(grid.path);
    routes = circuits(grid, seed);
    for (const surface of [layer, canvas]) {
      surface.width = Math.ceil(w * scale);
      surface.height = Math.ceil(h * scale);
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const c = staticContext;

    c.setTransform(scale, 0, 0, scale, 0, 0);
    c.lineWidth = 0.8;
    c.strokeStyle = "rgba(135,172,214,0.24)";
    c.stroke(mesh);
    for (const { points } of routes) {
      c.beginPath();
      for (const p of points) c.lineTo(p.x, p.y);
      c.strokeStyle = "rgba(48,141,250,0.55)";
      c.lineWidth = 1;
      c.stroke();
      for (const p of points) {
        c.beginPath();
        c.arc(p.x, p.y, 1.55, 0, Math.PI * 2);
        c.fillStyle = "rgba(101,187,255,0.83)";
        c.fill();
      }
      const [a, b] = points;

      if (!b) continue;

      c.beginPath();
      c.moveTo(a.x, a.y);
      c.lineTo(b.x, b.y);
      c.lineTo(
        (a.x + b.x) / 2 - ((b.y - a.y) * Math.sqrt(3)) / 2,
        (a.y + b.y) / 2 + ((b.x - a.x) * Math.sqrt(3)) / 2,
      );
      c.closePath();
      c.fillStyle = "rgba(40,130,240,0.13)";
      c.fill();
    }
    if (!layer.isConnected) {
      host.prepend(layer);
      host.dataset.ready = "true";
    }
    motion();
  }

  function move(e: PointerEvent) {
    if (!still.matches && fine.matches && e.pointerType === "mouse") {
      pointer = { x: e.clientX, y: e.clientY };
    }
  }
  function clear() {
    pointer = undefined;
  }
  const ro = new ResizeObserver(resize);

  ro.observe(host);
  still.addEventListener("change", motion);
  fine.addEventListener("change", resize);
  document.addEventListener("visibilitychange", motion);
  document.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", clear);
  window.addEventListener("blur", clear);

  return () => {
    cancelAnimationFrame(frame);
    ro.disconnect();
    still.removeEventListener("change", motion);
    fine.removeEventListener("change", resize);
    document.removeEventListener("visibilitychange", motion);
    document.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", clear);
    window.removeEventListener("blur", clear);
    layer.remove();
    delete host.dataset.ready;
  };
}
