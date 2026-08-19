import { motion } from "framer-motion";
import { Download } from "lucide-react";
import Reveal from "../components/Reveal";
import MagneticButton from "../components/MagneticButton";
import { profile } from "../data/profile";

export default function Resume() {
  return (
    <section className="relative px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center md:px-16">
            <motion.div
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(124,127,245,0.16),transparent_60%)]"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Let's build something meaningful.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-paper-dim">
              Want to know more about my skills and experience?
            </p>
            <div className="mt-10 flex justify-center">
              <MagneticButton href="public/resume/Vikas-Resume.pdf" variant="primary">
                Download Resume
                <Download size={16} />
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
