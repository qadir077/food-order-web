"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button'], input, select");

      if (cursorZone) {
        setLabel(cursorZone.getAttribute("data-cursor"));
        setHovered(true);
      } else if (interactive) {
        setLabel(null);
        setHovered(true);
      } else {
        setLabel(null);
        setHovered(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="noir-custom-cursor pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 select-none"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        animate={{
          width: label ? 76 : hovered ? 42 : 16,
          height: label ? 76 : hovered ? 42 : 16,
          backgroundColor: label
            ? "rgba(255, 102, 51, 0.94)"
            : hovered
            ? "rgba(247, 243, 236, 0.08)"
            : "rgba(255, 102, 51, 0.85)",
          borderColor: hovered
            ? "rgba(255, 102, 51, 0.9)"
            : "rgba(255, 102, 51, 0.3)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="flex items-center justify-center rounded-full border backdrop-blur-xs"
      >
        {label ? (
          <span className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#0B0B0A] uppercase">
            {label}
          </span>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
