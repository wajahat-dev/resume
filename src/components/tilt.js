import { useEffect, useRef } from "react";

// Tilts an element toward the pointer by writing CSS variables:
//   --rx / --ry  rotation in degrees
//   --gx / --gy  pointer position in % (for glare)
//   --tx / --ty  parallax shift in px (scaled by `shift`)
// On touch screens it can follow a horizontal drag instead (`drag`).
// Nothing moves for people who prefer reduced motion.
export default function Tilt({
  as: Tag = "div",
  max = 8,
  restX = 0,
  restY = 0,
  shift = 0,
  drag = false,
  className,
  style,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined" || !window.matchMedia) return;

    const set = (rx, ry, px, py) => {
      el.style.setProperty("--rx", `${rx}deg`);
      el.style.setProperty("--ry", `${ry}deg`);
      el.style.setProperty("--gx", `${(px + 0.5) * 100}%`);
      el.style.setProperty("--gy", `${(py + 0.5) * 100}%`);
      el.style.setProperty("--tx", `${-px * shift}px`);
      el.style.setProperty("--ty", `${-py * shift}px`);
    };
    const reset = () => set(restX, restY, 0, 0);
    reset();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let frame = 0;
    const schedule = (fn) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fn);
    };

    if (finePointer) {
      const onMove = (event) => {
        const box = el.getBoundingClientRect();
        const px = Math.max(-0.5, Math.min(0.5, (event.clientX - box.left) / box.width - 0.5));
        const py = Math.max(-0.5, Math.min(0.5, (event.clientY - box.top) / box.height - 0.5));
        schedule(() => set(restX - py * max * 2, restY + px * max * 2, px, py));
      };
      const onLeave = () => schedule(reset);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
      return () => {
        cancelAnimationFrame(frame);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    }

    if (!drag) return undefined;
    let start = null;
    const onDown = (event) => {
      start = { x: event.clientX, width: el.getBoundingClientRect().width };
    };
    const onMove = (event) => {
      if (!start) return;
      const px = Math.max(-0.5, Math.min(0.5, (event.clientX - start.x) / start.width));
      schedule(() => set(restX, restY + px * max * 4, px, 0));
    };
    const onUp = () => {
      start = null;
      schedule(reset);
    };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, [max, restX, restY, shift, drag]);

  return (
    <Tag ref={ref} className={className} style={style} {...rest}>
      {children}
    </Tag>
  );
}
