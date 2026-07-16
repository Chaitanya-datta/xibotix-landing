import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative overflow-hidden rounded-3xl border border-carbon-700 bg-carbon-900 px-8 py-16 text-center md:px-16"
      >
        <div className="absolute inset-0 bg-mesh-hero" aria-hidden="true" />
        <div className="relative">
          <h2 className="font-display text-3xl leading-tight text-mist-100 md:text-4xl">
            Build the next generation of movement with us
          </h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-mist-300">
            From robotics to rehabilitation, we're always looking for engineers, researchers,
            and partners who want to work across both.
          </p>
          <a
            href="mailto:contact@xibotix.com"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-mist-100 px-7 py-3 text-sm font-medium text-carbon-950 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
          >
            Get in touch
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
