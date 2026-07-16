import { motion } from "framer-motion";
import productAtlas from "../assets/images/product-atlas.jpg";
import productGrip from "../assets/images/product-grip.jpg";
import productStride from "../assets/images/product-stride.jpg";
import productFlex from "../assets/images/product-flex.jpg";

const products = [
  {
    name: "XB-Atlas",
    domain: "Robotics",
    accent: "circuit",
    description: "Full-body humanoid platform for research and light industrial tasks.",
    image: productAtlas,
    imagePosition: "50% 15%",
    alt: "XB-Atlas full-body humanoid robot in an active control environment",
  },
  {
    name: "XB-Grip",
    domain: "Robotics",
    accent: "circuit",
    description: "Vision-guided robotic hand for fine manipulation and object handling.",
    image: productGrip,
    imagePosition: "58% 45%",
    alt: "XB-Grip industrial robotic gripper performing precision manipulation",
  },
  {
    name: "XB-Stride",
    domain: "Rehabilitation",
    accent: "vitality",
    description: "Lower-limb exoskeleton assisting gait recovery after injury or stroke.",
    image: productStride,
    imagePosition: "50% 20%",
    alt: "XB-Stride powered lower-limb rehabilitation exoskeleton, studio product shot",
  },
  {
    name: "XB-Flex",
    domain: "Rehabilitation",
    accent: "vitality",
    description: "Upper-limb assistive brace with adaptive resistance for physiotherapy.",
    image: productFlex,
    imagePosition: "60% 40%",
    alt: "XB-Flex robotic arm exoskeleton worn on a patient's torso and arm",
  },
];

export default function Products() {
  return (
    <section id="products" className="bg-carbon-900/40 py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 max-w-lg">
          <span className="section-label">Product line</span>
          <div className="duality-rule my-4" />
          <h2 className="font-display text-3xl text-mist-100 md:text-4xl">
            Hardware from both sides of our work
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              whileHover={{ y: -5, transition: { duration: 0.25, ease: "easeOut" } }}
              className="group overflow-hidden rounded-2xl border border-carbon-700 bg-carbon-900 shadow-card transition-colors duration-300 hover:border-carbon-600"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  style={{ objectPosition: product.imagePosition }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-900/70 via-transparent to-transparent" />
                <span
                  className={`absolute left-3 top-3 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wide ${
                    product.accent === "circuit"
                      ? "bg-circuit-500/20 text-circuit-400"
                      : "bg-vitality-500/20 text-vitality-400"
                  }`}
                >
                  {product.domain}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg text-mist-100">{product.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-300">{product.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
