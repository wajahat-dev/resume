import { useEffect, useRef } from "react";

// Tilts an element toward the pointer by writing --rx / --ry (degrees) and
// --gx / --gy (glare position) as CSS variables. Styles decide what to do with
// them. Skipped for touch screens and for people who prefer reduced motion.
export default function Tilt({
  as: Tag = "div",
  max = 8,
  restX = 0,
  restY = 0,
  className,
  style,
  children,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined" || !window.matchMedia) return;

    const set = (rx, ry, gx, gy) => {
      el.style.setProperty("--rx", `${rx}deg`);
      el.style.setProperty("--ry", `${ry}deg`);
      el.style.setProperty("--gx", `${gx}%`);
      el.style.setProperty("--gy", `${gy}%`);
    };
    const rest = () => set(restX, restY, 50, 50);
    rest();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !finePointer) return;

    let frame = 0;
    const onMove = (event) => {
      const box = el.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width - 0.5;
      const py = (event.clientY - box.top) / box.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        set(restX - py * max * 2, restY + px * max * 2, (px + 0.5) * 100, (py + 0.5) * 100)
      );
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      rest();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [max, restX, restY]);

  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
