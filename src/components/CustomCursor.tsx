import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useIsFinePointer, useReducedMotion } from "../hooks/useMediaFlags";

export default function CustomCursor() {
  const isFine = useIsFinePointer();
  const reducedMotion = useReducedMotion();
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springConf = { damping: 28, stiffness: 320, mass: 0.4 };
  const ringX = useSpring(x, springConf);
  const ringY = useSpring(y, springConf);

  useEffect(() => {
    if (!isFine) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const overHandler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-cursor='hover']")) setHovering(true);
    };
    const outHandler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-cursor='hover']")) setHovering(false);
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", overHandler);
    document.addEventListener("mouseout", outHandler);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", overHandler);
      document.removeEventListener("mouseout", outHandler);
    };
  }, [isFine, visible, x, y]);

  if (!isFine || reducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <motion.div
        className="fixed top-0 left-0 rounded-full bg-paper"
        style={{
          x,
          y,
          width: 6,
          height: 6,
          translateX: -3,
          translateY: -3,
          opacity: visible ? 1 : 0,
        }}
      />
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-accent-soft/70"
        animate={{
          width: hovering ? 56 : 32,
          height: hovering ? 56 : 32,
          backgroundColor: hovering ? "rgba(124,127,245,0.12)" : "rgba(124,127,245,0)",
          opacity: visible ? 1 : 0,
        }}
        transition={{ type: "spring", damping: 22, stiffness: 260 }}
        style={{
          x: ringX,
          y: ringY,
          translateX: hovering ? -28 : -16,
          translateY: hovering ? -28 : -16,
        }}
      />
    </div>
  );
}
