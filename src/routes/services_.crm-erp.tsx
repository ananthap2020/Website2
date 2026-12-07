import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage } from "@/components/sections/ServiceDetailPage";
import { SERVICE_DETAILS } from "@/data/services-data";

const data = SERVICE_DETAILS["crm-erp"];

export const Route = createFileRoute("/services_/crm-erp")({
  head: () => ({
    meta: [
      { title: `${data.title} — Cyberjeet` },
      { name: "description", content: data.intro.slice(0, 160) },
    ],
    links: [{ rel: "canonical", href: "/services/crm-erp" }],
  }),
  component: () => <ServiceDetailPage data={data} />,
});
