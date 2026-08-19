import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
}: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * 0.35);
    y.set(relY * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "group relative inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-body text-sm font-medium tracking-wide transition-colors duration-300";
  const styles =
    variant === "primary"
      ? "bg-paper text-ink hover:bg-accent-soft"
      : "border border-ink-border text-paper hover:border-accent-soft/60 glass";

  const Comp: any = href ? motion.a : motion.button;

  return (
    <Comp
      ref={ref as any}
      href={href}
      onClick={onClick}
      data-cursor="hover"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.94 }}
      className={`${base} ${styles} ${className}`}
    >
      {variant === "primary" && (
        <span className="absolute inset-0 rounded-full bg-accent/40 blur-lg opacity-0 group-hover:opacity-70 transition-opacity duration-300 -z-10" />
      )}
      {children}
    </Comp>
  );
}
