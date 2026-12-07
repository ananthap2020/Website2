import { Routes, Route } from "react-router-dom";
import { Header } from "@/components/nav/Header";
import { Footer } from "@/components/nav/Footer";
import { MouseGlow } from "@/components/fx/MouseGlow";
import { useLenis } from "@/lib/useLenis";

import { Home } from "@/pages/Home";
import { AboutPage } from "@/pages/About";
import { CareersPage } from "@/pages/Careers";
import { ContactPage } from "@/pages/Contact";
import { IndustriesPage } from "@/pages/Industries";
import { ProductsPage } from "@/pages/Products";
import { ServicesPage } from "@/pages/Services";

// Product detail pages
import { AssetManagementPage } from "@/pages/products/AssetManagement";
import { ItsmPage } from "@/pages/products/Itsm";
import { NmsPage } from "@/pages/products/Nms";
import { PatchManagementPage } from "@/pages/products/PatchManagement";

// Service detail pages
import { VaptPage } from "@/pages/services/Vapt";
import { SoftwareDevPage } from "@/pages/services/SoftwareDev";
import { SocNocPage } from "@/pages/services/SocNoc";
import { ResourceManpowerPage } from "@/pages/services/ResourceManpower";
import { ManagedItPage } from "@/pages/services/ManagedIt";
import { IsoCertificationsPage } from "@/pages/services/IsoCertifications";
import { CrmErpPage } from "@/pages/services/CrmErp";
import { ConsultingPage } from "@/pages/services/Consulting";
import { CloudHostingPage } from "@/pages/services/CloudHosting";

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a
          href="#/"
          className="mt-6 inline-flex rounded-full bg-gradient-cyber px-5 py-2.5 text-sm font-medium text-primary-foreground glow-cyan"
        >
          Go home
        </a>
      </div>
    </div>
  );
}

function Layout() {
  useLenis();

  return (
    <>
      <MouseGlow />
      <Header />
      <main className="relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          {/* Product details */}
          <Route path="/products/asset-management" element={<AssetManagementPage />} />
          <Route path="/products/itsm" element={<ItsmPage />} />
          <Route path="/products/nms" element={<NmsPage />} />
          <Route path="/products/patch-management" element={<PatchManagementPage />} />
          {/* Service details */}
          <Route path="/services/vapt" element={<VaptPage />} />
          <Route path="/services/software-development" element={<SoftwareDevPage />} />
          <Route path="/services/soc-noc" element={<SocNocPage />} />
          <Route path="/services/resource-manpower" element={<ResourceManpowerPage />} />
          <Route path="/services/managed-it" element={<ManagedItPage />} />
          <Route path="/services/iso-certifications" element={<IsoCertificationsPage />} />
          <Route path="/services/crm-erp" element={<CrmErpPage />} />
          <Route path="/services/consulting" element={<ConsultingPage />} />
          <Route path="/services/cloud-hosting" element={<CloudHostingPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return <Layout />;
}
