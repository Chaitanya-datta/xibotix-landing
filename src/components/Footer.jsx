const columns = [
  {
    title: "Domains",
    links: [
      { label: "Humanoid Robotics", href: "#domains" },
      { label: "Rehabilitation Devices", href: "#domains" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Technology", href: "#technology" },
      { label: "Careers", href: "#cta" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-carbon-700">
      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-xl text-mist-100">XIBOTIX</p>
            <p className="mt-3 max-w-xs text-sm text-mist-300">
              AI-robotics company engineering humanoids and rehabilitation exoskeletons in
              Vellore, India.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="section-label">{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-mist-300 transition-colors duration-300 hover:text-mist-100">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-carbon-800 pt-6 text-xs text-mist-500 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} XIBOTIX Pvt Ltd. All rights reserved.</p>
          <p>Vellore Institute of Technology, Vellore, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
