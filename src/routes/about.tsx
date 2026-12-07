import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ProlibuSquaresBg } from "@/components/fx/ProlibuSquaresBg";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { OfficePresence } from "@/components/sections/OfficePresence";
import { MissionVisionValues } from "@/components/sections/MissionVisionValues";
import { DecadeTimeline } from "@/components/sections/DecadeTimeline";
import { CTA } from "@/components/sections/CTA";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Cyberjeet" },
      {
        name: "description",
        content:
          "A decade of building secure, scalable, intelligent digital ecosystems for global enterprises.",
      },
      { property: "og:title", content: "About Cyberjeet" },
      {
        property: "og:description",
        content: "Headquartered in Bangalore, serving enterprises across 15+ countries.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="relative">
      <ProlibuSquaresBg />
      <section className="relative pt-48 pb-16">
        <div className="container mx-auto max-w-5xl px-6 text-center relative">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-7xl font-semibold tracking-tight"
          >
            About <span className="text-gradient">Cyberjeet</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-6 max-w-4xl text-lg text-muted-foreground space-y-4 text-left md:text-center"
          >
            <p>
              Headquartered in Bangalore, India, Cyberjeet has grown into a trusted global provider
              of IT, Cybersecurity, and Enterprise Technology Services. For more than a decade, we
              have helped organizations build secure, scalable, and intelligent digital ecosystems
              that drive innovation, compliance, and long-term growth.
            </p>
            <p>
              Our expertise spans Cybersecurity Services, VAPT, IT Audits, ISO Certification
              Support, SOC 2 Readiness, DPDP Compliance, Cloud Migration, Digital Transformation,
              Software Development, Web & Mobile Applications, Salesforce, ERP & SAP Services, and
              Data Analytics.
            </p>
            <p>
              Alongside our services, we offer innovative solutions such as the Cyberjeet Patch
              Management Tool and IT Asset Management Solution, making Cyberjeet a trusted one-stop
              partner for modern enterprise technology and security needs.
            </p>
          </motion.div>
        </div>
      </section>

      <AboutPreview />

      <OfficePresence />

      <MissionVisionValues />

      <DecadeTimeline />

      <CTA />
    </div>
  );
}
