import { motion } from "framer-motion";
import Reveal, { Eyebrow } from "../components/Reveal";
import { currentlyLearning } from "../data/skills";

export default function Learning() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>currently-learning</Eyebrow>
        <Reveal delay={0.05}>
          <h2 className="font-display max-w-2xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Currently Learning & Building
          </h2>
        </Reveal>
      </div>

      <div className="relative mt-14 flex select-none flex-nowrap gap-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />

        <motion.div className="flex shrink-0 gap-4 animate-marquee">
          {[...currentlyLearning, ...currentlyLearning].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="glass shrink-0 whitespace-nowrap rounded-full px-6 py-3 font-mono text-sm text-paper-dim"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
