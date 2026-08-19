import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { Project } from "../data/projects";

type Props = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: Props) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-ink/90 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-8 md:p-10"
          >
            <button
              onClick={onClose}
              data-cursor="hover"
              aria-label="Close project details"
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-ink-border transition-colors hover:border-accent-soft/50"
            >
              <X size={16} />
            </button>

            <span className="font-mono text-xs text-accent-soft">{project.number}</span>
            <h3 className="font-display mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-4 text-paper-dim leading-relaxed">{project.description}</p>

            <div className="mt-8">
              <h4 className="eyebrow mb-3">features</h4>
              <ul className="space-y-2">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-paper-dim">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-soft" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h4 className="eyebrow mb-3">tech stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-ink-border px-3 py-1 font-mono text-[11px] text-paper-dim"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                data-cursor="hover"
                className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-accent-soft"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                data-cursor="hover"
                className="inline-flex items-center gap-2 rounded-full border border-ink-border px-6 py-3 text-sm font-medium text-paper transition-colors hover:border-accent-soft/50"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
