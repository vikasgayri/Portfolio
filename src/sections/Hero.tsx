import { useRef, type MouseEvent as ReactMouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import MagneticButton from "../components/MagneticButton";
import { profile } from "../data/profile";
import { useReducedMotion } from "../hooks/useMediaFlags";
import profileImg from "../assets/profile.png";

const techTags = [
  { label: "React", pos: "top-2 left-4", depth: 1 },
  { label: "Spring Boot", pos: "top-8 right-0", depth: 1.4 },
  { label: "Java", pos: "top-1/2 -right-2 -translate-y-1/2", depth: 0.8 },
  { label: "MongoDB", pos: "bottom-6 right-4", depth: 1.2 },
  { label: "Git", pos: "bottom-0 left-8", depth: 1 },
  { label: "Tailwind CSS", pos: "top-1/2 -left-4 -translate-y-1/2", depth: 1.3 },
];

type TechTagProps = {
  label: string;
  pos: string;
  depth: number;
  index: number;
  parallaxX: ReturnType<typeof useMotionValue<number>>;
  parallaxY: ReturnType<typeof useMotionValue<number>>;
};

function TechTag({ label, pos, depth, index, parallaxX, parallaxY }: TechTagProps) {
  const tagX = useTransform(parallaxX, [-0.5, 0.5], [-14 * depth, 14 * depth]);
  const tagY = useTransform(parallaxY, [-0.5, 0.5], [-14 * depth, 14 * depth]);

  return (
    <motion.div
      style={{ x: tagX, y: tagY }}
      className={`glass absolute ${pos} rounded-full px-3 py-1.5 font-mono text-[11px] text-paper-dim`}
    >
      <motion.span
        className="block"
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 4 + index * 0.4,
          repeat: Infinity,
          delay: index * 0.3,
          ease: "easeInOut",
        }}
      >
        {label}
      </motion.span>
    </motion.div>
  );
}

type DeveloperVisualProps = {
  parallaxX: ReturnType<typeof useMotionValue<number>>;
  parallaxY: ReturnType<typeof useMotionValue<number>>;
};

function DeveloperVisual({ parallaxX, parallaxY }: DeveloperVisualProps) {
  const cardX = useTransform(parallaxX, [-0.5, 0.5], [-10, 10]);
  const cardY = useTransform(parallaxY, [-0.5, 0.5], [-10, 10]);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <motion.div
        className="absolute inset-8 rounded-full border border-ink-border"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-16 rounded-full border border-ink-border"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-0 rounded-full bg-accent/20 blur-3xl"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        style={{ x: cardX, y: cardY }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="glass flex h-40 w-40 flex-col items-center justify-center gap-1.5 rounded-3xl px-4 text-center">
          <div className="relative h-12 w-12 overflow-hidden rounded-full border border-ink-border">
            <img
              src={profileImg}
              alt={profile.name}
              className="h-full w-full object-cover"
            />
          </div>
          <span className="font-display text-sm font-semibold text-paper">VG</span>
          <span className="text-[11px] leading-tight text-paper-dim">{profile.name}</span>
          <span className="font-mono text-[10px] text-accent-soft">Software Developer</span>
        </div>
      </motion.div>

      {techTags.map((tag, i) => (
        <TechTag
          key={tag.label}
          label={tag.label}
          pos={tag.pos}
          depth={tag.depth}
          index={i}
          parallaxX={parallaxX}
          parallaxY={parallaxY}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  // Normalized -0.5..0.5 offset from section center, used for the parallax visual.
  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  const smoothX = useSpring(parallaxX, { stiffness: 60, damping: 20, mass: 0.6 });
  const smoothY = useSpring(parallaxY, { stiffness: 60, damping: 20, mass: 0.6 });

  // Raw cursor position (px) within the section, used for the grid glow.
  const glowX = useMotionValue(-400);
  const glowY = useMotionValue(-400);
  const glowOpacity = useMotionValue(0);

  const handleMouseMove = (e: ReactMouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    parallaxX.set(relX / rect.width - 0.5);
    parallaxY.set(relY / rect.height - 0.5);
    glowX.set(relX);
    glowY.set(relY);
  };

  const handleMouseEnter = () => {
    if (!reducedMotion) glowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    glowOpacity.set(0);
    parallaxX.set(0);
    parallaxY.set(0);
  };

  const blobX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const blobY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center overflow-hidden px-6 py-28 md:px-10"
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        {/* cursor-follow glow over the grid */}
        <motion.div
          className="absolute h-[420px] w-[420px] rounded-full"
          style={{
            left: glowX,
            top: glowY,
            translateX: "-50%",
            translateY: "-50%",
            opacity: glowOpacity,
            background:
              "radial-gradient(circle, rgba(124,127,245,0.10) 0%, transparent 70%)",
            transition: "opacity 0.4s ease",
          }}
        />
        <motion.div
          className="absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-accent/25 blur-[120px]"
          style={{ x: blobX, y: blobY }}
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 h-[360px] w-[360px] rounded-full bg-cyan/10 blur-[110px]"
          style={{ x: blobX, y: blobY }}
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="eyebrow mb-6"
          >
            ~/{profile.location.toLowerCase().replace(/, /g, "/").replace(/ /g, "-")}
            <span className="animate-blink text-accent">_</span>
          </motion.p>

          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            <motion.span
              className="block overflow-hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
            >
              Hi, I'm Vikas Gayri.
            </motion.span>
            <motion.span
              className="mt-2 block overflow-hidden text-paper-dim"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
            >
              I build <span className="text-gradient">modern digital experiences</span>.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-8 max-w-lg text-lg text-paper-dim"
          >
            Building modern digital experiences and real-world applications with code.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
              variant="primary"
            >
              Explore My Work
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </MagneticButton>
            <MagneticButton
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              variant="secondary"
            >
              Let's Connect
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <DeveloperVisual parallaxX={smoothX} parallaxY={smoothY} />
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="eyebrow">scroll</span>
        <ArrowDown size={14} className="text-paper-dim" />
      </motion.div>
    </section>
  );
}