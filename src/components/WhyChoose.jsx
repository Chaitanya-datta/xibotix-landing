import { motion } from "framer-motion";

const reasons = [
  { title: "Dual-domain expertise", description: "One engineering core serving robotics and healthcare, not two disconnected teams." },
  { title: "In-house AI", description: "Perception, planning, and control models built and trained internally." },
  { title: "Clinical rigor", description: "Rehabilitation devices developed with safety and usability as first requirements." },
  { title: "Fast iteration", description: "Small, senior teams that move from prototype to field test quickly." },
];

export default function WhyChoose() {
  return (
    <section id="why-choose" className="bg-carbon-900/40 py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 max-w-lg">
          <span className="section-label">Why XIBOTIX</span>
          <div className="duality-rule my-4" />
          <h2 className="font-display text-3xl text-mist-100 md:text-4xl">
            What sets our approach apart
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-carbon-700 bg-carbon-700 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="bg-carbon-900 p-7 transition-colors duration-300 hover:bg-carbon-800"
            >
              <p className="font-mono text-xs text-mist-500">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-4 font-display text-lg text-mist-100">{reason.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-300">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
