import { motion } from "framer-motion";
import { Code2, Database, Sparkles, GraduationCap } from "lucide-react";
import Reveal, { Eyebrow } from "../components/Reveal";
import { profile } from "../data/profile";
import profileImg from "../assets/profile.png";

const highlights = [
  { icon: GraduationCap, label: "MCA Student" },
  { icon: Code2, label: "Full-Stack Development" },
  { icon: Sparkles, label: "Problem Solving" },
  { icon: Database, label: "Continuous Learning" },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>about-me</Eyebrow>
        <Reveal delay={0.05}>
          <h2 className="font-display max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Turning ideas into digital experiences.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 md:grid-cols-[0.85fr_1.15fr] md:items-center">
          <Reveal delay={0.1}>
            <div className="relative mx-auto max-w-sm">
              <motion.div
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent/25 via-transparent to-cyan/15 blur-xl"
                animate={{ opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="glass relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] p-1">
                <img
                  src={profileImg}
                  alt={profile.name}
                  className="h-full w-full rounded-[1.65rem] object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.15}>
              <p className="text-lg leading-relaxed text-paper-dim">
                I'm an MCA student with a genuine interest in software development —
                from crafting clean, responsive interfaces to designing the backend
                systems and databases that power them. I enjoy working across the
                stack, picking apart real-world problems, and shipping applications
                that actually work end to end.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-paper-dim">
                Right now, my focus is on modern web technologies and backend
                engineering — sharpening the fundamentals while building projects
                that mirror the kind of software I'd want to work on professionally.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <Reveal key={item.label} delay={0.2 + i * 0.06}>
                  <div
                    data-cursor="hover"
                    className="glass flex items-center gap-3 rounded-2xl px-4 py-4 transition-colors duration-300 hover:border-accent-soft/40"
                  >
                    <item.icon size={18} className="shrink-0 text-accent-soft" />
                    <span className="text-sm text-paper">{item.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}