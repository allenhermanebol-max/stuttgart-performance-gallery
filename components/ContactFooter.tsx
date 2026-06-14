import { Camera, Mail, MapPin, Network, Phone, PlayCircle } from "lucide-react";

const footerLinks = [
  { label: "Legal Notice", href: "#legal-notice" },
  { label: "Privacy", href: "#privacy" },
  { label: "Terms", href: "#terms" },
  { label: "Press", href: "mailto:contact@stuttgart-performance.example?subject=Press" },
  { label: "Careers", href: "mailto:contact@stuttgart-performance.example?subject=Careers" },
  { label: "Contact", href: "mailto:contact@stuttgart-performance.example" }
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/", icon: Camera },
  { label: "YouTube", href: "https://www.youtube.com/", icon: PlayCircle },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Network }
];

export default function ContactFooter() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-black pt-20">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-gold">
              Contact
            </p>
            <h2 className="font-display mt-4 max-w-2xl text-balance text-5xl leading-[0.98] text-platinum md:text-7xl">
              Stuttgart Performance Gallery
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-silver">
              Demo/contact details for an inofficial concept showcase. No sales,
              reservation or brand representation is implied.
            </p>
          </div>

          <div className="premium-border grid gap-6 rounded-lg p-6 md:grid-cols-2 md:p-8">
            <address className="not-italic text-sm leading-8 text-silver">
              <span className="mb-3 flex items-center gap-3 font-semibold text-platinum">
                <MapPin size={18} className="text-gold" aria-hidden="true" />
                Demo location
              </span>
              Stuttgart Performance Gallery
              <br />
              Königstraße 21
              <br />
              70173 Stuttgart
              <br />
              Germany
            </address>

            <div className="text-sm leading-8 text-silver">
              <p className="mb-3 flex items-center gap-3 font-semibold text-platinum">
                <Phone size={18} className="text-gold" aria-hidden="true" />
                Demo contact
              </p>
              <p>Phone: +49 711 458 2090</p>
              <p className="flex flex-wrap items-center gap-x-2">
                <Mail size={16} className="text-gold" aria-hidden="true" />
                <a
                  href="mailto:contact@stuttgart-performance.example"
                  className="transition hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  contact@stuttgart-performance.example
                </a>
              </p>
              <p>Opening Hours: Mon-Sat, 09:00-18:00</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-8 border-t border-white/10 py-8 lg:flex-row lg:items-center">
          <nav aria-label="Footer links" className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-[0.18em] text-silver transition hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-silver transition hover:border-gold/60 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="grid gap-3 border-t border-white/10 py-8 text-xs leading-6 text-silver md:grid-cols-3">
          <p id="legal-notice">
            Unofficial concept website. This project is not affiliated with Porsche AG.
          </p>
          <p id="privacy">
            Demo privacy note: no forms, tracking pixels or user accounts are implemented.
          </p>
          <p id="terms">
            All trademarks belong to their respective owners. Demo data and contact
            details are fictional.
          </p>
        </div>
      </div>
    </footer>
  );
}
