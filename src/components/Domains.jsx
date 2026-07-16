import { motion } from "framer-motion";
import { Bot, HeartPulse, ArrowUpRight } from "lucide-react";
import domainRobotics from "../assets/images/domain-robotics.jpg";
import domainRehab from "../assets/images/domain-rehab.jpg";

const domains = [
  {
    key: "robotics",
    icon: Bot,
    eyebrow: "Domain 01",
    title: "Humanoid Robotics",
    description:
      "Bipedal platforms built for balance, dexterous manipulation, and autonomous decision-making in unstructured environments — from research labs to industrial floors.",
    points: ["Bipedal locomotion", "Vision-guided manipulation", "On-device inference"],
    accent: "circuit",
    image: domainRobotics,
    imagePosition: "50% 12%",
    alt: "XIBOTIX humanoid robot undergoing hardware calibration in the robotics lab",
  },
  {
    key: "rehab",
    icon: HeartPulse,
    eyebrow: "Domain 02",
    title: "Rehabilitation Devices",
    description:
      "Wearable exoskeletons that assist and retrain movement for patients recovering mobility, guided by adaptive control systems tuned to each person's gait.",
    points: ["Adaptive exoskeleton control", "Gait retraining feedback", "Clinical-grade safety"],
    accent: "vitality",
    image: domainRehab,
    imagePosition: "50% 35%",
    alt: "Patient walking with a wearable lower-limb rehabilitation exoskeleton",
  },
];

export default function Domains() {
  return (
    <section id="domains" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
      <div className="mb-14 text-center">
        <span className="section-label">What we build</span>
        <div className="duality-rule mx-auto my-4" />
        <h2 className="font-display text-3xl text-mist-100 md:text-4xl">Two domains, equal focus</h2>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {domains.map((domain, i) => (
          <motion.article
            key={domain.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
            className="group flex flex-col overflow-hidden rounded-3xl border border-carbon-700 bg-carbon-900 shadow-card transition-colors duration-300 hover:border-carbon-600"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={domain.image}
                alt={domain.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                style={{ objectPosition: domain.imagePosition }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon-900 via-carbon-900/10 to-carbon-950/25" />
            </div>

            <div className="flex flex-1 flex-col p-8">
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                  domain.accent === "circuit" ? "bg-circuit-500/15 text-circuit-400" : "bg-vitality-500/15 text-vitality-400"
                }`}
              >
                <domain.icon size={20} aria-hidden="true" />
              </div>

              <p className="section-label mt-5">{domain.eyebrow}</p>
              <h3 className="mt-2 font-display text-2xl text-mist-100">{domain.title}</h3>
              <p className="mt-3 leading-relaxed text-mist-300">{domain.description}</p>

              <ul className="mt-6 space-y-2.5">
                {domain.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm text-mist-300">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        domain.accent === "circuit" ? "bg-circuit-500" : "bg-vitality-500"
                      }`}
                    />
                    {point}
                  </li>
                ))}
              </ul>

              <a
                href="#products"
                className={`group/link mt-8 inline-flex w-fit items-center gap-1 text-sm font-medium transition-colors duration-300 ${
                  domain.accent === "circuit" ? "text-circuit-400 hover:text-circuit-300" : "text-vitality-400 hover:text-vitality-300"
                }`}
              >
                See products
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
