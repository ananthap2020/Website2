import { Link, useLocation } from "react-router-dom";
import { Linkedin, Twitter, Facebook, Instagram, Github, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";

const COLS = [
  {
    h: "Company",
    colSpan: "lg:col-span-1",
    listClass: "space-y-2 flex flex-col",
    items: [
      ["About Us", "/about"],
      ["Industries", "/industries"],
      ["Careers", "/careers"],
      ["Contact Us", "/contact"],
    ],
  },
  {
    h: "Products",
    colSpan: "lg:col-span-1",
    listClass: "space-y-2 flex flex-col",
    items: [
      ["Patch Management", "/products/patch-management"],
      ["Asset Management", "/products/asset-management"],
      ["ITSM", "/products"],
    ],
  },
  {
    h: "Services",
    colSpan: "lg:col-span-1",
    listClass: "space-y-2 flex flex-col",
    items: [
      ["SOC & NOC Services", "/services/soc-noc"],
      ["VAPT Services", "/services/vapt"],
      ["Software Development", "/services/software-development"],
      ["Cloud & Migration", "/services/cloud-hosting"],
      ["And more...", "/services"],
    ],
  },
];

export function Footer() {
  const location = useLocation();
  const isContactPage = location.pathname === "/contact";

  return (
    <footer className="relative mt-20 border-t border-border/60 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <div className="container mx-auto max-w-7xl px-6 py-16 relative">
        <div className="flex flex-col gap-12">
          {/* Top Row: Info and Links */}
          <div className="grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-2 flex flex-col justify-start">
              <Link to="/" className="flex items-center gap-2.5">
                <img
                  src="/cyberjeet.png"
                  alt="Cyberjeet Logo"
                  className="h-10 w-auto rounded-md object-contain"
                />
              </Link>
              <p className="mt-4 max-w-sm text-sm text-muted-foreground">
                {SITE.legal} — your trusted partner for cybersecurity, cloud and digital
                transformation.
              </p>
              <p className="mt-6 text-sm font-display text-gradient">{SITE.footerTagline}</p>
            </div>

            <div className="lg:col-span-3">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {COLS.map((c) => (
                  <div key={c.h}>
                    <h4 className="text-sm font-semibold mb-4">{c.h}</h4>
                    <ul className={`text-sm text-muted-foreground ${c.listClass}`}>
                      {c.items.map(([l, to]) => (
                        <li key={l}>
                          <Link to={to} className="hover:text-foreground transition-colors">
                            {l}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row: Map and Contact Boxes */}
          <div
            className={`grid gap-10 pt-8 border-t border-border/60 ${isContactPage ? "" : "lg:grid-cols-5"}`}
          >
            {!isContactPage && (
              <div className="lg:col-span-2">
                <div className="rounded-2xl glass border-gradient overflow-hidden max-w-[280px]">
                  <iframe
                    title="Cyberjeet Bangalore office"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5580.069931787788!2d77.64947257320853!3d12.91846781604474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1529f710a7db%3A0x64f3e01bfdbdf929!2sCyberjeet%20Pvt%20Ltd!5e1!3m2!1sen!2sin!4v1782363188549!5m2!1sen!2sin"
                    className="w-full h-40 grayscale-[0.4] contrast-110"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            )}

            <div className={isContactPage ? "w-full" : "lg:col-span-3"}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                <div className="glass border-gradient p-4 rounded-xl flex items-start gap-3 h-full">
                  <div className="rounded-full bg-primary/10 p-2 shrink-0">
                    <MapPin className="size-4 text-primary" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-sm font-semibold text-foreground">Location</h4>
                    <span className="leading-snug">{SITE.address}</span>
                  </div>
                </div>

                <div className="glass border-gradient p-4 rounded-xl flex items-start gap-3 h-full">
                  <div className="rounded-full bg-primary/10 p-2 shrink-0">
                    <Phone className="size-4 text-primary" />
                  </div>
                  <div className="flex flex-col gap-1 leading-snug">
                    <h4 className="text-sm font-semibold text-foreground">Contact</h4>
                    {SITE.phones.map((p) => (
                      <span key={p}>{p}</span>
                    ))}
                  </div>
                </div>

                <div className="glass border-gradient p-4 rounded-xl flex items-start gap-3 h-full">
                  <div className="rounded-full bg-primary/10 p-2 shrink-0">
                    <Mail className="size-4 text-primary" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-sm font-semibold text-foreground">Email</h4>
                    <span className="leading-snug">{SITE.email}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-8 border-t border-border/30">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-6 px-1">
                <a
                  href="https://www.facebook.com/p/Cyberjeet-Pvt-Ltd-100076178978212/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="text-muted-foreground hover:text-primary transition-all hover:scale-110"
                >
                  <Facebook className="size-5" />
                </a>
                <a
                  href="https://x.com/CyberjeetP"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X (Twitter)"
                  className="text-muted-foreground hover:text-primary transition-all hover:scale-110"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="none"
                    className="size-5"
                    aria-hidden="true"
                  >
                    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/cyberjeet_pvt.ltd"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="text-muted-foreground hover:text-primary transition-all hover:scale-110"
                >
                  <Instagram className="size-5" />
                </a>
              </div>
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} {SITE.legal}. All rights reserved.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 bg-muted/10 border border-border/20 rounded-xl p-3 backdrop-blur-sm">
              {/* <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mr-1">
                Certifications & Recognitions
              </div> */}
              <img
                src="/make_in_india_clean.png"
                alt="Make in India"
                className="h-18 w-auto object-contain pointer-events-none select-none dark:invert-0"
                draggable={false}
              />
              <div className="flex items-center gap-4 object-contain pointer-events-none select-none">
                <img
                  src="/image%20(10).png"
                  alt="CMMI Level 3"
                  className="h-14 w-auto object-contain pointer-events-none select-none"
                  draggable={false}
                />
                <img
                  src="/image%20(11).png"
                  alt="ISO 27001 Certified"
                  className="h-18 w-auto object-contain pointer-events-none select-none"
                  draggable={false}
                />
                <img
                  src="/iso9001_clean.png"
                  alt="ISO 9001 Certified"
                  className="h-14 w-auto object-contain pointer-events-none select-none"
                  draggable={false}
                />

              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
