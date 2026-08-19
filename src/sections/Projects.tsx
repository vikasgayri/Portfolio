import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal, { Eyebrow } from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import { filterCategories, Project, projects } from "../data/projects";

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filterCategories)[number]>("All");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="relative px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow>projects</Eyebrow>
            <Reveal delay={0.05}>
              <h2 className="font-display max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Things I've Built
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="glass flex flex-wrap gap-1 rounded-full p-1">
              {filterCategories.map((cat) => (
                <button
                  key={cat}
                  data-cursor="hover"
                  onClick={() => setFilter(cat)}
                  className="relative rounded-full px-4 py-2 text-sm text-paper-dim transition-colors"
                >
                  {filter === cat && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-paper"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className={`relative z-10 ${filter === cat ? "text-ink" : ""}`}>
                    {cat}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-14 grid gap-6 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={() => setActive(project)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
