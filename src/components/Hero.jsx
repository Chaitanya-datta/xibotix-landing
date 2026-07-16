import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroLab from "../assets/images/hero-lab.jpg";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
      <div className="absolute inset-0 bg-mesh-hero" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 md:grid-cols-2 md:items-center md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="section-label">AI &amp; Robotics, Vellore</span>
          <h1 className="mt-5 font-display text-4xl leading-[1.1] tracking-tight text-mist-100 md:text-6xl">
            One AI Platform.
            <br />
            <span className="bg-duality-gradient bg-clip-text text-transparent">
              Two Transformative Domains.
            </span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-mist-300">
            XIBOTIX builds humanoid robots and rehabilitation exoskeletons on a single
            shared stack — the same AI, perception, and control systems powering
            autonomous work and restored human movement.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#domains"
              className="group inline-flex items-center gap-2 rounded-full bg-mist-100 px-6 py-3 text-sm font-medium text-carbon-950 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow"
            >
              Explore Our Work
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#technology"
              className="rounded-full border border-carbon-600 px-6 py-3 text-sm text-mist-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-vitality-500 hover:text-vitality-400"
            >
              Explore Technology
            </a>
          </div>

          <div className="mt-14 flex gap-10 border-t border-carbon-800 pt-8">
            <div>
              <p className="font-display text-2xl text-mist-100">2</p>
              <p className="section-label mt-1">Core domains, one stack</p>
            </div>
            <div>
              <p className="font-display text-2xl text-mist-100">2019</p>
              <p className="section-label mt-1">Founded in Vellore</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-3xl border border-carbon-700 shadow-glow"
          >
            <img
              src={heroLab}
              alt="Advanced humanoid robot being reviewed by engineers in an AI robotics laboratory"
              loading="eager"
              fetchPriority="high"
              className="h-[420px] w-full object-cover md:h-[520px]"
              style={{ objectPosition: "60% 30%" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/70 via-transparent to-transparent" />
          </motion.div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-carbon-700 bg-carbon-900/90 px-5 py-4 backdrop-blur-xl md:block">
            <p className="section-label">Currently in R&amp;D</p>
            <p className="mt-1 font-display text-sm text-mist-100">Humanoid gait control v2</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
