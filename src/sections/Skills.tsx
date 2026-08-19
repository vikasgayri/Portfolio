import { motion } from "framer-motion";
import Reveal, { Eyebrow } from "../components/Reveal";
import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>skills</Eyebrow>
        <Reveal delay={0.05}>
          <h2 className="font-display max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            The stack I build with.
          </h2>
        </Reveal>

        <div className="mt-16 space-y-14">
          {skillCategories.map((category, ci) => (
            <Reveal key={category.id} delay={0.05 * ci}>
              <div>
                <div className="mb-5 flex items-baseline gap-3">
                  <h3 className="font-display text-lg font-medium text-paper">
                    {category.label}
                  </h3>
                  <span className="font-mono text-xs text-paper-faint">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, i) => (
                    <motion.div
                      key={skill}
                      data-cursor="hover"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.04 }}
                      whileHover={{ y: -4 }}
                      className="glass group relative overflow-hidden rounded-xl px-5 py-3 transition-colors duration-300 hover:border-accent-soft/40"
                    >
                      <span className="absolute inset-0 -z-10 bg-gradient-to-br from-accent/0 via-accent/0 to-cyan/0 opacity-0 transition-opacity duration-300 group-hover:from-accent/10 group-hover:opacity-100" />
                      <span className="font-body text-sm text-paper-dim transition-colors duration-300 group-hover:text-paper">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
