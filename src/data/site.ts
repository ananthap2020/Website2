import {
  Shield,
  Bug,
  Code2,
  Cloud,
  FileCheck,
  LifeBuoy,
  Briefcase,
  Database,
  Users,
  Cpu,
  BarChart3,
  Lock,
  Globe,
  Zap,
  Layers,
  HeartPulse,
  Landmark,
  Factory,
  ShoppingCart,
  GraduationCap,
  Building2,
  Server,
  Home,
  Info,
  User,
  Package,
  Users2,
  Contact,
  Briefcase as BriefcaseIcon,
  Network,
} from "lucide-react";

export const SITE = {
  name: "Cyberjeet",
  legal: "Cyberjeet Pvt Ltd",
  tagline: "Secure. Scale. Transform.",
  footerTagline: "Doing Business Securely is Key to Success.",
  phones: ["+91 90082 15621", "+1 917 695 2833"],
  email: "sales@cyberjeet.com",
  address:
    "401, 1st Floor, Unit B2, Pentaken Tower, 28th Main Rd, HSR Layout, Bengaluru, Karnataka 560102",
};

export const STATS = [
  { v: "10+", k: "Years Experience" },
  { v: "24×7", k: "SOC & NOC" },
  { v: "Global", k: "Enterprise Reach" },
  { v: "AI", k: "Driven Security" },
];

export const CLIENTS = [
  "RSA",
  "Imperva",
  "Micro Focus",
  "BeyondTrust",
  "Trustbuilder",
  "Edgenexus",
  "Cisco",
  "Fortinet",
  "Splunk",
  "Palo Alto",
];

export const SERVICES = [
  {
    icon: Shield,
    title: "24×7 SOC & NOC",
    desc: "End-to-end security monitoring and IT operations management with global response teams.",
    link: "/services/soc-noc",
  },
  {
    icon: Bug,
    title: "VAPT",
    desc: "Vulnerability Assessment & Penetration Testing to proactively identify and mitigate threats.",
    link: "/services/vapt",
  },
  {
    icon: Code2,
    title: "Software, Web & Mobile",
    desc: "Scalable enterprise-grade digital products engineered for resilience and speed.",
    link: "/services/software-development",
  },
  {
    icon: Cloud,
    title: "Cloud Hosting & Migration",
    desc: "AWS, Azure, GCP and private cloud — architected for performance and compliance.",
    link: "/services/cloud-hosting",
  },
  {
    icon: FileCheck,
    title: "ISO Certifications & Audits",
    desc: "Compliance-focused consulting to meet ISO 27001, SOC 2, PCI-DSS and more.",
    link: "/services/iso-certifications",
  },
  {
    icon: LifeBuoy,
    title: "Managed IT & Remote Support",
    desc: "Round-the-clock infrastructure management with predictable SLAs.",
    link: "/services/managed-it",
  },
  {
    icon: Briefcase,
    title: "Consulting & Implementation",
    desc: "Technology transformation strategy backed by rigorous project delivery.",
    link: "/services/consulting",
  },
  {
    icon: Database,
    title: "Salesforce, ERP, SAP & CRM",
    desc: "Enterprise automation and workflow optimization across your stack.",
    link: "/services/crm-erp",
  },
  {
    icon: Users,
    title: "Resource & Manpower",
    desc: "On-demand skilled IT workforce — vetted, trained, and enterprise-ready.",
    link: "/services/resource-manpower",
  },
];

export const PRODUCTS = [
  {
    icon: Layers,
    title: "Patch Management",
    desc: "Centralized platform for automated software patching across enterprise networks.",
    color: "from-cyan-400 to-blue-500",
    link: "/products/patch-management",
  },
  {
    icon: Server,
    title: "Asset Management",
    desc: "Track, maintain and optimize enterprise assets with real-time visibility.",
    color: "from-blue-500 to-purple-500",
    link: "/products/asset-management",
  },
  {
    icon: Lock,
    title: "ITSM",
    desc: "Streamline operations, automate workflows, and deliver better IT services.",
    color: "from-purple-500 to-pink-500",
    link: "/products/itsm",
  },
  {
    icon: Network,
    title: "NMS",
    desc: "Monitor network health, manage performance, and ensure reliable connectivity.",
    color: "from-blue-500 to-cyan-500",
    link: "/products/nms",
  },
];

export const WHY = [
  {
    icon: Cpu,
    title: "AI-Driven Security",
    desc: "Machine learning models that detect anomalies before they become incidents.",
  },
  { icon: Zap, title: "24×7 Monitoring", desc: "Always-on SOC analysts watching your perimeter." },
  {
    icon: Layers,
    title: "Enterprise Scalability",
    desc: "Architectures that grow from one office to one hundred.",
  },
  { icon: Cloud, title: "Cloud-Native", desc: "Built on the world's leading cloud platforms." },
  { icon: FileCheck, title: "Compliance Expertise", desc: "ISO, SOC, HIPAA, PCI, GDPR — covered." },
  {
    icon: Globe,
    title: "Global Delivery",
    desc: "Engineers across timezones for follow-the-sun support.",
  },
  {
    icon: BarChart3,
    title: "Automation First",
    desc: "Repeatable, auditable, infrastructure-as-code from day one.",
  },
  {
    icon: Users,
    title: "Dedicated Team",
    desc: "Named engineers who learn your business inside out.",
  },
];

export const INDUSTRIES = [
  { icon: Landmark, title: "Banking & Financial Services" },
  { icon: HeartPulse, title: "Healthcare" },
  { icon: Factory, title: "Manufacturing" },
  { icon: ShoppingCart, title: "Retail & eCommerce" },
  { icon: Building2, title: "Government" },
  { icon: GraduationCap, title: "Education" },
  { icon: Cpu, title: "Enterprise SaaS" },
];

export const TESTIMONIALS = [
  {
    name: "Sachit Srinivas",
    role: "Director, Apollo Power Systems",
    quote:
      "I wanted to express our sincere appreciation for the outstanding work done by the Cyberjeet team in implementing and migrating to M365 for our organization. Their professionalism, technical depth, and responsiveness made what could have been a complex transition feel effortless.",
  },
  {
    name: "Priya Menon",
    role: "CISO, Fintech Group",
    quote:
      "Cyberjeet's SOC team gave us visibility we never had before. Mean time to detect dropped by 70% in the first quarter and we sleep better at night.",
  },
  {
    name: "Rahul Kapoor",
    role: "VP Engineering, Global Manufacturing",
    quote:
      "From VAPT through ISO 27001 certification, their consultants felt like part of our team. The discipline they brought is now part of how we ship.",
  },
];

export const NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "About Us", icon: Info },
  { to: "/services", label: "Services", icon: User },
  { to: "/products", label: "Products", icon: Package },
  { to: "/industries", label: "Partners", icon: Users2 },
  { to: "/contact", label: "Contact Us", icon: Contact },
  { to: "/careers", label: "Career", icon: BriefcaseIcon },
];
