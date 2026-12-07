import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/pages/Services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Cyberjeet" },
      {
        name: "description",
        content:
          "SOC, VAPT, cloud migration, software development, ISO audits, managed IT and ERP services.",
      },
      { property: "og:title", content: "Cyberjeet Services" },
      {
        property: "og:description",
        content: "End-to-end enterprise technology services from a single accountable partner.",
      },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});
