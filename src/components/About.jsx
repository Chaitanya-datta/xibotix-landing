import { motion } from "framer-motion";

const stats = [
  { value: "2019", label: "Founded" },
  { value: "12+", label: "Engineers & researchers" },
  { value: "Vellore", label: "Home base" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="section-label">About XIBOTIX</span>
          <div className="duality-rule my-4" />
          <h2 className="max-w-lg font-display text-3xl leading-tight text-mist-100 md:text-4xl">
            Built at the intersection of movement and machine intelligence.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="space-y-6"
        >
          <p className="leading-relaxed text-mist-300">
            We work on two problems that look different on the surface but share the same
            engineering core: teaching a machine to move like a body, and helping a body move
            again. Our humanoid platforms and rehabilitation exoskeletons are developed by the
            same AI, controls, and mechanical teams — every gait model we refine for a robot
            informs the assistive devices we build for patients, and the reverse.
          </p>
          <div className="grid grid-cols-3 gap-6 border-t border-carbon-700 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-xl text-mist-100 md:text-2xl">{stat.value}</p>
                <p className="section-label mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
