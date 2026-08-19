import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "../data/projects";

type Props = {
  project: Project;
  onOpen: () => void;
};

export default function ProjectCard({ project, onOpen }: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
    stiffness: 220,
    damping: 20,
  });
  const imgX = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 18,
  });
  const imgY = useSpring(useTransform(y, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 18,
  });

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      layout
      className="group"
      style={{ perspective: 1200 }}
    >
      <motion.button
        ref={ref}
        data-cursor="hover"
        onClick={onOpen}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="glass relative block w-full overflow-hidden rounded-3xl text-left transition-colors duration-300 hover:border-accent-soft/40"
      >

        {/* PROJECT IMAGE */}
        <motion.div
          style={{ x: imgX, y: imgY }}
          className="relative h-64 w-full overflow-hidden"
        >
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* PROJECT DETAILS */}
        <div className="p-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-xs text-accent-soft">
              {project.number}
            </span>

            <span className="font-mono text-xs text-paper-faint">
              {project.category}
            </span>
          </div>

          <h3 className="font-display text-xl font-medium text-paper">
            {project.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm text-paper-dim">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-full border border-ink-border px-3 py-1 font-mono text-[11px] text-paper-faint"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

      </motion.button>
    </motion.div>
  );
}
