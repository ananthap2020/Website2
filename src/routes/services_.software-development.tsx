import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage } from "@/components/sections/ServiceDetailPage";
import { SERVICE_DETAILS } from "@/data/services-data";

const data = SERVICE_DETAILS["software-development"];

export const Route = createFileRoute("/services_/software-development")({
  head: () => ({
    meta: [
      { title: `${data.title} — Cyberjeet` },
      { name: "description", content: data.intro.slice(0, 160) },
    ],
    links: [{ rel: "canonical", href: "/services/software-development" }],
  }),
  component: () => <ServiceDetailPage data={data} />,
});
