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
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ServiceOffering {
  title: string;
  desc: string;
  bullets?: string[];
}

export interface ServiceBenefit {
  title: string;
  desc: string;
}

export interface ServiceProcess {
  step: string;
  title: string;
  desc: string;
}

export interface ServiceDetail {
  slug: string;
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  intro: string;
  accent: string;
  offerings: ServiceOffering[];
  benefits: ServiceBenefit[];
  whyChoose: ServiceBenefit[];
  process?: ServiceProcess[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "soc-noc": {
    slug: "soc-noc",
    icon: Shield,
    title: "24×7 SOC & NOC Services",
    subtitle: "Secure. Monitor. Respond. Anytime.",
    accent: "#00F0FF",
    intro:
      "Cyber threats and IT disruptions don't wait — and neither do we. Cyberjeet's 24×7 SOC & NOC Services deliver round-the-clock security monitoring, threat detection, incident response, and infrastructure management to keep your business protected and performing at its best.",
    offerings: [
      {
        title: "🔒 24×7 SOC Services",
        desc: "Real-time cybersecurity monitoring with expert analysts who detect and neutralize threats before they impact your business.",
        bullets: [
          "Real-time threat detection & response",
          "SIEM, SOAR & UEBA integration",
          "Proactive threat hunting",
          "Compliance-ready reporting",
          "Expert L1, L2 & L3 security analysts",
        ],
      },
      {
        title: "🌐 24×7 NOC Services",
        desc: "Continuous IT operations monitoring with proactive issue resolution to ensure maximum uptime and peak performance.",
        bullets: [
          "Continuous network & server monitoring",
          "Proactive issue resolution",
          "Infrastructure health monitoring",
          "Cloud & on-premise support",
          "SLA-driven incident management",
        ],
      },
    ],
    benefits: [
      {
        title: "Unified Security & IT Monitoring",
        desc: "Single pane of glass across cybersecurity and IT operations.",
      },
      {
        title: "Faster Detection & Response",
        desc: "Reduced MTTD & MTTR through coordinated security and IT response.",
      },
      {
        title: "Maximum Uptime & Performance",
        desc: "Zero-downtime focus with peak infrastructure reliability.",
      },
      {
        title: "Cost-Effective Managed Services",
        desc: "Eliminate expensive in-house teams with our managed SOC & NOC model.",
      },
    ],
    whyChoose: [
      {
        title: "10+ Years of Industry Expertise",
        desc: "Trusted by enterprises across diverse industries for security and IT operations.",
      },
      {
        title: "Dedicated 24×7 Monitoring Centers",
        desc: "Skilled analysts with advanced tools for round-the-clock protection.",
      },
      {
        title: "Flexible Engagement Models",
        desc: "On-premises, hybrid, or fully managed — tailored to your infrastructure.",
      },
      {
        title: "ISO 27001-Aligned Operations",
        desc: "Global best practices with proprietary security & management tools.",
      },
    ],
  },

  vapt: {
    slug: "vapt",
    icon: Bug,
    title: "VAPT Services",
    subtitle: "Identify Risks Before Attackers Do",
    accent: "#7B61FF",
    intro:
      "Cyber threats are evolving every day. Cyberjeet's Vulnerability Assessment & Penetration Testing (VAPT) services help you uncover security gaps, strengthen defenses, and protect critical business assets before they can be exploited.\n\nWith 10+ years of cybersecurity expertise, we help organizations across Banking, Healthcare, Retail, Manufacturing, and Enterprise IT build a stronger security posture and meet compliance requirements.",
    offerings: [
      {
        title: "🔹 Certified Security Experts",
        desc: "CEH, OSCP, CISSP, CISA & ISO 27001-certified professionals leading every engagement.",
        bullets: [],
      },
      {
        title: "🔹 Tailored Security Assessments",
        desc: "Customized testing aligned with your business, industry, and compliance needs.",
        bullets: [],
      },
      {
        title: "🔹 End-to-End Cybersecurity Partner",
        desc: "Beyond VAPT — we provide SOC, NOC, Managed Security, Audits, Cloud Services, and Compliance Consulting.",
        bullets: [],
      },
    ],
    benefits: [
      {
        title: "Proactive Protection",
        desc: "Stay ahead of threats by identifying vulnerabilities before attackers exploit them.",
      },
      {
        title: "Compliance Ready",
        desc: "Meet ISO 27001, PCI-DSS, HIPAA, GDPR, and other regulatory standards with confidence.",
      },
      {
        title: "Customer Trust",
        desc: "Strengthen your security posture and build lasting trust with your customers.",
      },
    ],
    whyChoose: [
      {
        title: "10+ Years of Cybersecurity Expertise",
        desc: "Proven success across Banking, IT, Healthcare, and Enterprise sectors.",
      },
      {
        title: "Certified Security Team",
        desc: "CEH, OSCP, CISSP, CISA & ISO 27001 Lead Auditors on every engagement.",
      },
      {
        title: "Custom Engagements",
        desc: "Tailored to your business size, industry, and compliance requirements.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Scope & Assess",
        desc: "Identify applications, systems, and assets for testing.",
      },
      {
        step: "02",
        title: "Discover Vulnerabilities",
        desc: "Combine automated scanning with expert-led analysis.",
      },
      {
        step: "03",
        title: "Simulate Real Attacks",
        desc: "Perform penetration testing to validate security weaknesses.",
      },
      {
        step: "04",
        title: "Remediate & Report",
        desc: "Receive detailed findings with actionable recommendations.",
      },
      {
        step: "05",
        title: "Verify & Secure",
        desc: "Retesting ensures vulnerabilities are successfully resolved.",
      },
    ],
  },

  "software-development": {
    slug: "software-development",
    icon: Code2,
    title: "Software, Web & Mobile App Development",
    subtitle: "Turning Ideas into Powerful Digital Solutions",
    accent: "#34D399",
    intro:
      "At Cyberjeet, we build scalable, secure, and high-performance software solutions that help businesses innovate, automate, and grow. From custom software and web applications to mobile apps, we create digital experiences designed for the future.",
    offerings: [
      {
        title: "💻 Custom Software Development",
        desc: "Tailored solutions built around your unique business needs.",
        bullets: [
          "Enterprise Applications",
          "Workflow Automation",
          "ERP & CRM Solutions",
          "SaaS Platforms",
          "Business Process Optimization",
        ],
      },
      {
        title: "🌐 Web Application Development",
        desc: "Modern, responsive, and secure web experiences that drive results.",
        bullets: [
          "eCommerce Platforms",
          "Enterprise Portals",
          "Content Management Systems",
          "Cloud-Native Applications",
          "SEO-Friendly Solutions",
        ],
      },
      {
        title: "📱 Mobile App Development",
        desc: "Seamless mobile experiences for customers and teams.",
        bullets: [
          "iOS & Android Apps",
          "Cross-Platform Development",
          "Enterprise Mobility Solutions",
          "Customer-Facing Applications",
          "On-Demand Service Apps",
        ],
      },
    ],
    benefits: [
      {
        title: "Full-Stack Expertise",
        desc: "Software, web, and mobile development under one roof.",
      },
      { title: "Agile & DevOps Driven", desc: "Faster delivery with continuous innovation." },
      {
        title: "Security-First Approach",
        desc: "Built with security and compliance at every stage.",
      },
      {
        title: "Cloud-Native Solutions",
        desc: "Optimized for AWS, Azure, GCP, and private clouds.",
      },
      { title: "24×7 Support", desc: "Reliable maintenance and maximum uptime." },
      {
        title: "Proven Industry Experience",
        desc: "Trusted by BFSI, Healthcare, Retail, Manufacturing, and Government sectors.",
      },
    ],
    whyChoose: [
      {
        title: "Full-Stack Expertise",
        desc: "Software, web, and mobile platforms with modern frameworks under one roof.",
      },
      {
        title: "Agile & DevOps Driven",
        desc: "Faster delivery with continuous feedback and innovation.",
      },
      {
        title: "Security-First Approach",
        desc: "Built with security and compliance at every stage of development.",
      },
      {
        title: "Cloud-Native Solutions",
        desc: "Optimized for AWS, Azure, GCP, and private cloud environments.",
      },
    ],
  },

  "cloud-hosting": {
    slug: "cloud-hosting",
    icon: Cloud,
    title: "Cloud Hosting & Migration",
    subtitle: "Secure. Scale. Transform.",
    accent: "#FBBF24",
    intro:
      "Modern businesses need a cloud strategy that delivers performance, security, and agility. Cyberjeet's Cloud Hosting & Migration Services help organizations seamlessly move, optimize, and manage workloads across public, private, and hybrid cloud environments.",
    offerings: [
      {
        title: "☁️ Public Cloud Hosting & Migration",
        desc: "Accelerate your cloud journey with AWS, Azure, and Google Cloud.",
        bullets: [
          "Cloud Migration & Modernization",
          "Application Re-Hosting & Re-Platforming",
          "Cost Optimization & Managed Services",
        ],
      },
      {
        title: "🔒 Private Cloud Solutions",
        desc: "Dedicated environments built for security and control.",
        bullets: [
          "Custom Private Cloud Infrastructure",
          "Hyper-Converged Infrastructure (HCI)",
          "Data Sovereignty & Compliance",
        ],
      },
      {
        title: "🔄 Hybrid & Multi-Cloud",
        desc: "The flexibility to run workloads wherever they perform best.",
        bullets: [
          "Hybrid Cloud Architecture",
          "Multi-Cloud Management",
          "Disaster Recovery & High Availability",
        ],
      },
      {
        title: "🛡️ Cloud Security & Compliance",
        desc: "Protect your cloud environment with enterprise-grade security.",
        bullets: [
          "24×7 SOC & NOC Monitoring",
          "ISO 27001, HIPAA, PCI-DSS & GDPR Compliance",
          "Cloud Security Posture Management (CSPM)",
        ],
      },
      {
        title: "⚙️ Cloud Consulting & Managed Services",
        desc: "Expert guidance from strategy to ongoing operations.",
        bullets: [
          "Cloud Readiness Assessment",
          "Performance Monitoring & Optimization",
          "Dedicated Support for Critical Applications",
        ],
      },
    ],
    benefits: [
      {
        title: "Faster Cloud Adoption",
        desc: "Minimal downtime with proven migration methodologies.",
      },
      { title: "On-Demand Scalability", desc: "Business agility with instant resource scaling." },
      {
        title: "24×7 Monitoring",
        desc: "Proactive management and issue resolution around the clock.",
      },
      {
        title: "Enhanced Security & Compliance",
        desc: "Enterprise-grade protection aligned with global standards.",
      },
      {
        title: "Reduced Infrastructure Costs",
        desc: "Lower TCO with optimized, right-sized cloud environments.",
      },
    ],
    whyChoose: [
      {
        title: "End-to-End Cloud Expertise",
        desc: "From strategy and architecture to migration and ongoing optimization.",
      },
      {
        title: "Public, Private & Hybrid Specialists",
        desc: "The right cloud mix for your performance, security, and cost needs.",
      },
      {
        title: "Zero-Disruption Migration",
        desc: "Proven methodologies that minimize risk and downtime.",
      },
      {
        title: "Integrated Security with 24×7 SOC & NOC",
        desc: "Advanced threat detection built into your cloud operations.",
      },
      {
        title: "Performance & Cost Optimization",
        desc: "Intelligent resource management and right-sized infrastructure.",
      },
      {
        title: "10+ Years of Enterprise Cloud Experience",
        desc: "Trusted across BFSI, Healthcare, Manufacturing, and IT sectors.",
      },
    ],
  },

  "iso-certifications": {
    slug: "iso-certifications",
    icon: FileCheck,
    title: "ISO Certifications & IT Audits",
    subtitle: "Simplify Compliance. Strengthen Trust.",
    accent: "#FB7185",
    intro:
      "Achieving compliance doesn't have to be complex. Cyberjeet helps organizations implement security frameworks, prepare for audits, and achieve certifications with confidence. With 10+ years of expertise, we support businesses across BFSI, Healthcare, IT, Manufacturing, and Government sectors.",
    offerings: [
      {
        title: "📋 ISO Certifications, Compliance & Governance",
        desc: "End-to-end support for achieving and maintaining global certifications.",
        bullets: [
          "ISO/IEC 27001 (Information Security Management)",
          "ISO 22301 (Business Continuity Management)",
          "ISO 20000 (IT Service Management)",
          "ISO 9001 (Quality Management)",
          "SOC 2 Readiness Assessment & Compliance Support",
          "DPDP Act Compliance & Privacy Framework Implementation",
          "ISO 27001 Implementation & Certification Support",
          "ISO 22301 Business Continuity Planning (BCP)",
          "ISO 20000 & ITSM Framework Implementation",
          "Compliance Readiness & Governance Consulting",
          "Policies, Procedures & ISMS Documentation",
        ],
      },
      {
        title: "🔍 IT & Cybersecurity Audits",
        desc: "Identify risks, security gaps, and compliance weaknesses before they impact your business.",
        bullets: [
          "Internal IT & Cybersecurity Audits",
          "Security Controls & Infrastructure Assessments",
          "Regulatory Compliance Audits (RBI, SEBI, HIPAA, PCI-DSS, GDPR)",
          "Risk & Gap Assessments",
          "Audit Documentation & Evidence Preparation",
        ],
      },
    ],
    benefits: [
      {
        title: "Faster Certification & Audit Readiness",
        desc: "Expert guidance to meet compliance timelines with confidence.",
      },
      {
        title: "Reduced Compliance Risks",
        desc: "Identify vulnerabilities before they result in penalties or breaches.",
      },
      {
        title: "Audit-Ready Documentation",
        desc: "Policies, SOPs, risk registers, and controls prepared for auditors.",
      },
      {
        title: "Industry-Specific Expertise",
        desc: "Tailored support for BFSI, IT, Healthcare, Manufacturing, and Fintech.",
      },
      {
        title: "Certified Auditors & Security Experts",
        desc: "ISO 27001 Lead Auditors, CISAs, CISSPs, and compliance professionals.",
      },
    ],
    whyChoose: [
      {
        title: "10+ Years of Compliance Consulting",
        desc: "Trusted by enterprises and startups for audits, certifications, and IT governance.",
      },
      {
        title: "End-to-End Implementation & Audit Support",
        desc: "From documentation and implementation to training and post-audit remediation.",
      },
      {
        title: "Expertise Across Global Standards",
        desc: "Real-world audit experience with Big 4 firms, regulators, and global customers.",
      },
      {
        title: "Tailored for Your Industry & Goals",
        desc: "Frameworks and recommendations built for your business — not templated.",
      },
    ],
  },

  "managed-it": {
    slug: "managed-it",
    icon: LifeBuoy,
    title: "Managed IT & Remote Support",
    subtitle: "Keep Your Business Running 24×7",
    accent: "#38BDF8",
    intro:
      "Technology downtime impacts productivity, revenue, and customer trust. Cyberjeet's Managed IT & Remote Support Services provide proactive monitoring, expert support, and end-to-end IT management to keep your business secure, optimized, and always available.\n\nWith 10+ years of experience supporting enterprises across Banking, Healthcare, Manufacturing, Retail, and Technology sectors, we act as an extension of your IT team.",
    offerings: [
      {
        title: "🖥️ Complete IT Management",
        desc: "Full-spectrum IT operations support for your entire infrastructure.",
        bullets: [
          "24×7 Helpdesk & Remote Support",
          "Server & Network Monitoring",
          "Endpoint & Device Management",
          "IT Asset Management",
        ],
      },
      {
        title: "☁️ Cloud & Infrastructure Support",
        desc: "Expert management of your cloud and on-premise environments.",
        bullets: [
          "AWS, Azure, GCP & Microsoft 365 Management",
          "Backup & Disaster Recovery",
          "Performance Optimization",
          "Infrastructure Maintenance",
        ],
      },
      {
        title: "🛡️ Security & Compliance",
        desc: "Integrated security monitoring and compliance-ready operations.",
        bullets: [
          "SOC-Driven Security Monitoring",
          "Patch Management & Endpoint Protection",
          "Compliance Support (ISO 27001, HIPAA, GDPR & RBI)",
        ],
      },
    ],
    benefits: [
      {
        title: "Reduced Downtime",
        desc: "Faster issue resolution with round-the-clock monitoring and support.",
      },
      {
        title: "Cost-Effective IT",
        desc: "A smarter alternative to building and maintaining in-house IT teams.",
      },
      {
        title: "Scalable Support",
        desc: "Easily adapt services as your business grows or changes.",
      },
      {
        title: "Enhanced Security",
        desc: "Continuous protection with SOC integration and endpoint security.",
      },
      {
        title: "Certified IT Experts",
        desc: "Access to professionals with MCP, CCNA, CISM, ITIL, and Azure certifications.",
      },
      {
        title: "Compliance-Ready Operations",
        desc: "Support for ISO 27001, HIPAA, RBI, and GDPR standards.",
      },
    ],
    whyChoose: [
      {
        title: "10+ Years of Enterprise IT Experience",
        desc: "Trusted by BFSI, Healthcare, Manufacturing, and Government clients.",
      },
      {
        title: "Certified Engineers & Support Specialists",
        desc: "MCP, CCNA, CCNP, CISM, ITIL, CompTIA, and Azure certified professionals.",
      },
      {
        title: "End-to-End Infrastructure Management",
        desc: "From endpoint to cloud, we manage your entire IT ecosystem.",
      },
      {
        title: "Proactive Monitoring & Preventive Maintenance",
        desc: "We prevent problems before they occur and plan for your growth.",
      },
      {
        title: "Anywhere, Anytime Remote Support",
        desc: "Help is always just a click away with our remote support capabilities.",
      },
    ],
  },

  consulting: {
    slug: "consulting",
    icon: Briefcase,
    title: "Consulting & Implementation",
    subtitle: "Strategy Meets Execution",
    accent: "#A3E635",
    intro:
      "At Cyberjeet, we help organizations transform technology into business outcomes. From digital transformation initiatives and platform implementations to cybersecurity consulting and project delivery, we provide expert guidance backed by hands-on execution.\n\nWith 10+ years of cross-industry experience, our consultants help businesses modernize operations, reduce risk, and accelerate growth.",
    offerings: [
      {
        title: "🚀 Digital Transformation & IT Strategy",
        desc: "Strategic roadmaps to modernize your technology landscape and accelerate outcomes.",
        bullets: [
          "Technology Roadmaps",
          "Digital Maturity Assessments",
          "Cloud Readiness & Migration Planning",
          "Change Management Support",
        ],
      },
      {
        title: "⚙️ Enterprise Platform Implementation",
        desc: "End-to-end deployment of enterprise platforms tailored to your workflows.",
        bullets: [
          "ERP, CRM & ITSM Deployments",
          "Microsoft 365 & Azure Solutions",
          "System Integrations",
          "Data Migration & Validation",
        ],
      },
      {
        title: "🛡️ Cybersecurity Consulting",
        desc: "Strategic guidance to build a robust security posture aligned with industry standards.",
        bullets: [
          "Security Architecture Reviews",
          "Risk Assessment & Mitigation",
          "Compliance Roadmaps (ISO 27001, SOC 2, GDPR)",
          "Incident Response Planning",
        ],
      },
      {
        title: "📊 Project Management & Delivery",
        desc: "Rigorous project delivery using proven methodologies and certified leadership.",
        bullets: [
          "Agile & Waterfall Methodologies",
          "PMP & PRINCE2 Certified Leadership",
          "Progress Tracking & Governance",
          "Quality Assurance & Risk Control",
        ],
      },
    ],
    benefits: [
      {
        title: "Business-Aligned Decisions",
        desc: "Technology decisions driven by business objectives, not the other way around.",
      },
      {
        title: "Faster Project Delivery",
        desc: "Proven methodologies and experienced teams ensure on-time execution.",
      },
      {
        title: "Reduced Implementation Risks",
        desc: "Thorough planning and testing minimize risks at every stage.",
      },
      {
        title: "Knowledge Transfer & Enablement",
        desc: "We empower your internal teams with training and documentation.",
      },
    ],
    whyChoose: [
      {
        title: "10+ Years of Consulting Experience",
        desc: "Deep industry expertise across BFSI, Healthcare, Manufacturing, Retail, and IT.",
      },
      {
        title: "Certified Technology & Security Experts",
        desc: "PMP, ITIL, CISSP, and platform-specific certified consultants.",
      },
      {
        title: "End-to-End Strategy, Implementation & Support",
        desc: "From planning to execution to ongoing managed services.",
      },
      {
        title: "Tailored for Your Industry & Goals",
        desc: "Solutions built for your business — not one-size-fits-all templates.",
      },
    ],
  },

  "crm-erp": {
    slug: "crm-erp",
    icon: Database,
    title: "Salesforce, ERP, SAP & CRM Solutions",
    subtitle: "Streamline Operations. Accelerate Growth.",
    accent: "#E879F9",
    intro:
      "Modern businesses need connected systems that drive efficiency, improve customer experiences, and deliver actionable insights. Cyberjeet provides end-to-end Salesforce, ERP, SAP, and CRM solutions that automate workflows, optimize operations, and support smarter decision-making.",
    offerings: [
      {
        title: "☁️ Salesforce Implementation & Customization",
        desc: "Tailored CRM solutions to drive sales, service, and marketing outcomes.",
        bullets: [
          "Sales, Service & Marketing Cloud Solutions",
          "Workflow Automation",
          "Custom Dashboards & Reporting",
          "Third-Party Integrations",
        ],
      },
      {
        title: "⚙️ ERP Integration & Optimization",
        desc: "Streamline business processes across every department.",
        bullets: [
          "Finance & Supply Chain Automation",
          "Procurement & Inventory Management",
          "HR & Operations Integration",
          "Real-Time Business Reporting",
        ],
      },
      {
        title: "🏢 SAP Implementation & Support",
        desc: "End-to-end SAP lifecycle services for enterprise process automation.",
        bullets: [
          "SAP S/4HANA Migration",
          "Module Configuration & Optimization",
          "Ongoing Support & Maintenance",
          "Enterprise Process Automation",
        ],
      },
      {
        title: "🤝 CRM Consulting & Support",
        desc: "Improve customer experience with actionable insights and automation.",
        bullets: [
          "Customer 360° Insights",
          "Marketing Automation",
          "Analytics & Performance Dashboards",
          "Customer Experience Enhancement",
        ],
      },
      {
        title: "🔄 Integration & Managed Services",
        desc: "Seamless connectivity and ongoing optimization for enterprise systems.",
        bullets: [
          "Cloud & On-Premise Integration",
          "User Training & Change Management",
          "Continuous Support & Optimization",
        ],
      },
    ],
    benefits: [
      {
        title: "Improved Operational Efficiency",
        desc: "Automate workflows and eliminate process bottlenecks.",
      },
      {
        title: "Enhanced Customer Engagement",
        desc: "360° customer insights to improve retention and satisfaction.",
      },
      {
        title: "Real-Time Analytics & Insights",
        desc: "Make informed decisions with integrated dashboards and KPIs.",
      },
      {
        title: "Scalable & Future-Ready",
        desc: "Easily adapt to business growth and evolving technology needs.",
      },
      {
        title: "Strong Security & Compliance",
        desc: "Enterprise systems aligned with industry standards and data protection.",
      },
      {
        title: "Expert-Led Implementations",
        desc: "Certified Salesforce, SAP, and ERP consultants with multi-industry experience.",
      },
    ],
    whyChoose: [
      {
        title: "10+ Years of Enterprise Technology Experience",
        desc: "Proven success across Banking, Healthcare, Manufacturing, Retail, and IT.",
      },
      {
        title: "Certified Salesforce, SAP & ERP Specialists",
        desc: "Salesforce Certified Consultants, SAP Associates, and ERP Implementation Experts.",
      },
      {
        title: "Industry-Focused, Customized Solutions",
        desc: "Tailored implementations aligned with your business goals and requirements.",
      },
      {
        title: "End-to-End Implementation & Managed Support",
        desc: "Complete lifecycle services from deployment to ongoing optimization.",
      },
    ],
  },

  "resource-manpower": {
    slug: "resource-manpower",
    icon: Users,
    title: "Resource & Manpower Services",
    subtitle: "On-Demand Skilled IT Workforce",
    accent: "#2DD4BF",
    intro:
      "Our Resource & Manpower Services provide businesses with highly skilled professionals for temporary, long-term, or project-based assignments. We help organizations bridge skill gaps in IT, cybersecurity, and software development; manage peak workloads without hiring full-time employees; and ensure continuity for critical business operations.",
    offerings: [
      {
        title: "IT & Network Engineers",
        desc: "Skilled in firewall management, SIEM, endpoint security, cloud infrastructure, and network monitoring.",
        bullets: [],
      },
      {
        title: "Cybersecurity Specialists",
        desc: "Certified ethical hackers, SOC analysts, incident responders, and compliance auditors.",
        bullets: [],
      },
      {
        title: "Software Development Professionals",
        desc: "Developers, QA engineers, DevOps, and full-stack developers.",
        bullets: [],
      },
      {
        title: "Managed Services Support Staff",
        desc: "L1/L2 engineers for remote support, monitoring, patch management, and helpdesk operations.",
        bullets: [],
      },
      {
        title: "Project-Based Experts",
        desc: "Consultants and specialists for short-term IT, security, and business technology projects.",
        bullets: [],
      },
      {
        title: "Hybrid Teams",
        desc: "Custom teams combining multiple skill sets for large-scale or long-duration projects.",
        bullets: [],
      },
    ],
    benefits: [
      {
        title: "Scalable Workforce",
        desc: "Quickly scale teams up or down based on business demands.",
      },
      {
        title: "Cost Efficiency",
        desc: "Reduce recruitment, onboarding, and training costs while maintaining quality.",
      },
      {
        title: "Certified Expertise",
        desc: "Access to professionals with certifications like CCNA, CISSP, CEH, PMP, ISO Lead Auditors, and more.",
      },
      {
        title: "Seamless Integration",
        desc: "Our resources work closely with your existing teams, processes, and tools.",
      },
      {
        title: "End-to-End Support",
        desc: "From recruitment to deployment, management, and reporting, Cyberjeet handles it all.",
      },
    ],
    whyChoose: [
      {
        title: "10+ Years Experience",
        desc: "Providing skilled professionals for IT, cybersecurity, and enterprise projects.",
      },
      {
        title: "Custom Staffing",
        desc: "Solutions tailored to your industry, project requirements, and compliance needs.",
      },
      {
        title: "Verified Talent Pool",
        desc: "Access to certified professionals across IT operations, cybersecurity, and software development.",
      },
      {
        title: "Flexible Engagement",
        desc: "Short-term, long-term, on-site, remote, or hybrid models.",
      },
      {
        title: "Full-Service Partner",
        desc: "Beyond staffing, we provide SOC/NOC, managed IT, software development, audits, and compliance.",
      },
    ],
  },
};
