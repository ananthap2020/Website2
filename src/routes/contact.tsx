import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { ProlibuSquaresBg } from "@/components/fx/ProlibuSquaresBg";
import { ContactForm } from "@/components/forms/ContactForm";
import { SITE } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Cyberjeet" },
      {
        name: "description",
        content:
          "Talk to a Cyberjeet architect. Bangalore HQ. Global delivery. Reply within 1 business day.",
      },
      { property: "og:title", content: "Contact Cyberjeet" },
      {
        property: "og:description",
        content: "Bangalore HQ. Global delivery. Reply within 1 business day.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact Cyberjeet",
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="relative">
      <ProlibuSquaresBg />
      <section className="relative pt-48 pb-12">
        <div className="container mx-auto max-w-5xl px-6 text-center relative">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-semibold tracking-tight"
          >
            Let's <span className="text-gradient">build something secure</span>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
          >
            Tell us about your environment and goals. A senior architect will respond within one
            business day.
          </motion.p>
        </div>
      </section>

      <section className="relative py-16">
        <div className="container mx-auto max-w-6xl px-6 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3 rounded-3xl glass border-gradient p-6 md:p-10">
            <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
            <ContactForm />
          </div>

          <aside className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl glass border-gradient p-6">
              <MapPin className="size-5 text-primary mb-3" />
              <h3 className="font-semibold">Headquarters</h3>
              <p className="mt-2 text-sm text-muted-foreground">{SITE.address}</p>
            </div>
            <div className="rounded-2xl glass border-gradient p-6">
              <Phone className="size-5 text-primary mb-3" />
              <h3 className="font-semibold">Call us</h3>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                {SITE.phones.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl glass border-gradient p-6">
              <Mail className="size-5 text-primary mb-3" />
              <h3 className="font-semibold">Email</h3>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-2 inline-block text-sm text-primary hover:text-neon"
              >
                {SITE.email}
              </a>
            </div>
            {/* <div className="rounded-2xl glass border-gradient p-4 flex items-center gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-gradient-cyber glow-cyan">
                <MessageSquare className="size-5 text-primary-foreground" />
              </span>
              <div>
                <p className="text-sm font-medium">Cyberjeet Assistant</p>
                <p className="text-xs text-muted-foreground">Online · typically replies in minutes</p>
              </div>
            </div> */}
          </aside>
        </div>

        <div className="container mx-auto max-w-6xl px-6 mt-10">
          <div className="rounded-3xl glass border-gradient overflow-hidden">
            <iframe
              title="Cyberjeet Bangalore office"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5580.069931787788!2d77.64947257320853!3d12.91846781604474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1529f710a7db%3A0x64f3e01bfdbdf929!2sCyberjeet%20Pvt%20Ltd!5e1!3m2!1sen!2sin!4v1782363188549!5m2!1sen!2sin"
              className="w-full h-80 grayscale-[0.4] contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
