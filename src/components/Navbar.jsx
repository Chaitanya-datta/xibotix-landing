import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Domains", href: "#domains" },
  { label: "Products", href: "#products" },
  { label: "Technology", href: "#technology" },
  { label: "Why Us", href: "#why-choose" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleMobileNavClick = (event, href) => {
    event.preventDefault();
    setOpen(false);
    document.body.style.overflow = "";
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-carbon-950/80 backdrop-blur-xl border-b border-carbon-700" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="font-display text-xl font-semibold tracking-wide text-mist-100">
          XIBOTIX
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-mist-300 transition-colors duration-300 hover:text-mist-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#cta"
          className="hidden rounded-full border border-carbon-600 px-5 py-2 text-sm text-mist-100 transition-colors duration-300 hover:border-circuit-500 hover:text-circuit-400 md:inline-block"
        >
          Partner With Us
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="text-mist-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-carbon-700 bg-carbon-950/95 backdrop-blur-xl md:hidden"
          >
            {links.map((link) => (
              <li key={link.href} className="border-b border-carbon-800">
                <a
                  href={link.href}
                  onClick={(event) => handleMobileNavClick(event, link.href)}
                  className="block px-6 py-4 text-mist-300 transition-colors duration-300 hover:text-mist-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="p-6">
              <a
                href="#cta"
                onClick={(event) => handleMobileNavClick(event, "#cta")}
                className="block rounded-full border border-carbon-600 py-3 text-center text-mist-100 transition-colors duration-300 hover:border-circuit-500 hover:text-circuit-400"
              >
                Partner With Us
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
