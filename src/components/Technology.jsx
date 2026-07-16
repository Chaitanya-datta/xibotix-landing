import { motion } from "framer-motion";
import { Cpu, Eye, Waypoints, ShieldCheck } from "lucide-react";

const capabilities = [
  {
    icon: Cpu,
    title: "AI & control models",
    description: "LLM-driven planning and reinforcement-learned control shared across humanoids and exoskeletons.",
  },
  {
    icon: Eye,
    title: "Computer vision",
    description: "Real-time perception stacks for object recognition, spatial mapping, and safe navigation.",
  },
  {
    icon: Waypoints,
    title: "Precision actuation",
    description: "Custom actuators tuned for both robotic joints and wearable device torque profiles.",
  },
  {
    icon: ShieldCheck,
    title: "Safety systems",
    description: "Redundant sensing and fail-safe logic built for labs, floors, and clinical use.",
  },
];

export default function Technology() {
  return (
    <section id="technology" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="mb-14 max-w-lg">
        <span className="section-label">Technology</span>
        <div className="duality-rule my-4" />
        <h2 className="font-display text-3xl text-mist-100 md:text-4xl">
          One technology stack, two applications
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((cap, i) => (
          <motion.div
            key={cap.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
            whileHover={{ y: -4, transition: { duration: 0.25, ease: "easeOut" } }}
            className="rounded-2xl border border-carbon-700 bg-carbon-900 p-6 transition-colors duration-300 hover:border-carbon-600"
          >
            <cap.icon size={22} className="text-vitality-400" aria-hidden="true" />
            <h3 className="mt-4 font-display text-base text-mist-100">{cap.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mist-300">{cap.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
