import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Instagram, Linkedin, Mail, MapPin, Send } from "lucide-react";
import Reveal, { Eyebrow } from "../components/Reveal";
import FormField from "../components/FormField";
import MagneticButton from "../components/MagneticButton";
import { formspreeEndpoint, profile, socials } from "../data/profile";

const infoLinks = [
  { icon: Mail, label: profile.email, href: socials.email },
  { icon: MapPin, label: profile.location, href: undefined },
  { icon: Github, label: "GitHub", href: socials.github },
  { icon: Linkedin, label: "LinkedIn", href: socials.linkedin },
  { icon: Instagram, label: "@vikas._.2k5", href: socials.instagram },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(formspreeEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative px-6 py-28 md:px-10 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>contact</Eyebrow>
        <Reveal delay={0.05}>
          <h2 className="font-display max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Let's create something great.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <Reveal delay={0.1}>
            <div className="space-y-4">
              {infoLinks.map((item) => {
                const content = (
                  <div
                    data-cursor="hover"
                    className="glass flex items-center gap-4 rounded-2xl px-5 py-4 transition-colors duration-300 hover:border-accent-soft/40"
                  >
                    <item.icon size={17} className="text-accent-soft" />
                    <span className="text-sm text-paper-dim">{item.label}</span>
                  </div>
                );
                return item.href ? (
                  <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass flex h-full min-h-[320px] flex-col items-center justify-center rounded-3xl p-10 text-center"
              >
                <Send size={22} className="mb-4 text-accent-soft" />
                <h3 className="font-display text-2xl font-medium">Message sent.</h3>
                <p className="mt-2 text-paper-dim">
                  Thanks for reaching out — I'll get back to you soon.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass space-y-5 rounded-3xl p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Name" name="name" required />
                  <FormField label="Email" name="email" type="email" required />
                </div>
                <FormField label="Subject" name="subject" required />
                <FormField label="Message" name="message" textarea required />

                {status === "error" && (
                  <p className="text-sm text-red-400">
                    Something went wrong sending your message — please try again, or email me
                    directly at {profile.email}.
                  </p>
                )}

                <MagneticButton variant="primary" className="w-full justify-center">
                  {status === "sending" ? "Sending..." : "Send Message"}
                  <Send size={15} />
                </MagneticButton>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}