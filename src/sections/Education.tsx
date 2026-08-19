import { motion } from "framer-motion";
import Reveal, { Eyebrow } from "../components/Reveal";

const timeline = [
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "Geetanjali Institute of Technical Studies (GITS),udaipur",
    period: "Currently Pursuing",
    status: "current",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institute: "mohanlal sukhadia university (MLSU) , udaipur ",
    period: "2023 — 2025",
    status: "past",
  },
];

export default function Education() {
  return (
    <section id="education" className="relative px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-4xl">
        <Eyebrow>education</Eyebrow>
        <Reveal delay={0.05}>
          <h2 className="font-display max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Academic path.
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-ink-border" />
          <div className="space-y-14">
            {timeline.map((item, i) => (
              <Reveal key={item.degree} delay={i * 0.1}>
                <div className="relative pl-10">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 + 0.2 }}
                    className={`absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border ${
                      item.status === "current"
                        ? "border-accent-soft bg-accent/30"
                        : "border-ink-border bg-ink-elevated"
                    }`}
                  >
                    {item.status === "current" && (
                      <motion.span
                        className="h-1.5 w-1.5 rounded-full bg-accent-soft"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                      />
                    )}
                  </motion.span>

                  <span className="eyebrow">{item.period}</span>
                  <h3 className="font-display mt-2 text-2xl font-medium text-paper">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-paper-dim">{item.institute}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
