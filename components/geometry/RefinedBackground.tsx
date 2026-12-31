"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { startGeometry } from "./render";

function intensity(path: string) {
  if (path === "/") return 0.55;
  if (path === "/about") return 0.4;
  if (path === "/projects") return 0.2;
  if (path.startsWith("/projects/")) return 0.25;

  return 0.15;
}

export function RefinedBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  const path = usePathname();

  useEffect(() => {
    if (ref.current) return startGeometry(ref.current);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="geometry"
      style={{ opacity: intensity(path) }}
    >
      <canvas ref={ref} />
    </div>
  );
}
