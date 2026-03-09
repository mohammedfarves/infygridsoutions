import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GradientButton } from "@/components/ui/gradient-button";
import { ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const serviceData: Record<string, {
  title: string; tagline: string; description: string;
  techStack: string[]; benefits: string[];
  process: { step: string; desc: string }[];
}> = {
  "website-development": {
    title: "Website Development",
    tagline: "Build stunning, high-performance websites",
    description: "We create custom websites that are visually stunning, blazing fast, and optimized for search engines. From simple landing pages to complex web applications, our team delivers solutions that drive results.",
    techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "AWS", "Vercel"],
    benefits: ["100% responsive design", "SEO optimized architecture", "Fast loading speeds (<2s)", "Secure & scalable infrastructure", "CMS integration", "Analytics & tracking setup"],
    process: [
      { step: "Requirements Analysis", desc: "Understanding your business goals and target audience." },
      { step: "UI/UX Design", desc: "Creating wireframes and visual prototypes for approval." },
      { step: "Frontend Development", desc: "Building pixel-perfect, responsive interfaces." },
      { step: "Backend Integration", desc: "Setting up APIs, databases, and server infrastructure." },
      { step: "Testing & QA", desc: "Rigorous testing across devices and browsers." },
      { step: "Launch & Support", desc: "Deployment, monitoring, and ongoing maintenance." },
    ],
  },
  "mobile-app-development": {
    title: "Mobile App Development",
    tagline: "Native & cross-platform mobile solutions",
    description: "Build powerful mobile applications for iOS and Android. We specialize in cross-platform development using Flutter and React Native, delivering native-like experiences at reduced cost and time.",
    techStack: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "REST APIs", "GraphQL", "App Store / Play Store"],
    benefits: ["Cross-platform compatibility", "Native performance", "Offline functionality", "Push notifications", "App store optimization", "Regular updates & maintenance"],
    process: [
      { step: "Discovery & Planning", desc: "Define app features, user flows, and technical requirements." },
      { step: "Prototype & Design", desc: "Interactive prototypes with polished UI/UX." },
      { step: "Development", desc: "Agile development with regular sprints and demos." },
      { step: "Testing", desc: "Automated and manual testing on real devices." },
      { step: "App Store Launch", desc: "Publishing to App Store and Google Play." },
      { step: "Post-Launch Support", desc: "Bug fixes, updates, and feature enhancements." },
    ],
  },
  "software-development": {
    title: "Software Development",
    tagline: "Enterprise-grade custom software",
    description: "We build robust, scalable software solutions tailored to your unique business processes. From SaaS platforms to internal tools, our engineering team delivers reliable software that grows with your business.",
    techStack: ["Python", "Node.js", "React", "PostgreSQL", "Docker", "Kubernetes", "AWS", "CI/CD"],
    benefits: ["Custom-built for your needs", "Scalable architecture", "API-first design", "Automated workflows", "Third-party integrations", "24/7 monitoring"],
    process: [
      { step: "Business Analysis", desc: "Deep dive into your workflows and pain points." },
      { step: "Architecture Design", desc: "Designing scalable, maintainable system architecture." },
      { step: "Iterative Development", desc: "Building in sprints with continuous feedback." },
      { step: "Integration & Testing", desc: "Connecting systems and thorough quality assurance." },
      { step: "Deployment", desc: "Cloud deployment with monitoring and alerts." },
      { step: "Evolution", desc: "Continuous improvement based on user feedback." },
    ],
  },
  "erp-solutions": {
    title: "ERP Solutions",
    tagline: "Streamline your business operations",
    description: "Custom ERP systems designed to unify your business processes — from inventory and HR to finance and customer management. Reduce manual work and gain real-time insights into your operations.",
    techStack: ["React", "Node.js", "PostgreSQL", "Python", "Docker", "AWS", "REST APIs", "Redis"],
    benefits: ["Centralized data management", "Automated business processes", "Real-time reporting", "Multi-department integration", "Role-based access control", "Mobile-friendly dashboards"],
    process: [
      { step: "Process Mapping", desc: "Document existing workflows across departments." },
      { step: "System Design", desc: "Design modules and integrations architecture." },
      { step: "Module Development", desc: "Build individual modules with integration points." },
      { step: "Data Migration", desc: "Safely migrate existing data to the new system." },
      { step: "Training & Deployment", desc: "Train your team and go live." },
      { step: "Ongoing Support", desc: "Regular updates and feature enhancements." },
    ],
  },
  "ui-ux-design": {
    title: "UI/UX Design",
    tagline: "Design that delights and converts",
    description: "User-centered design that combines beauty with functionality. We create intuitive interfaces that reduce friction, increase engagement, and deliver measurable business results.",
    techStack: ["Figma", "Adobe XD", "Framer", "Principle", "Miro", "Hotjar", "Google Analytics", "A/B Testing"],
    benefits: ["User research & personas", "Wireframing & prototyping", "Visual design systems", "Usability testing", "Accessibility compliance", "Design-to-dev handoff"],
    process: [
      { step: "User Research", desc: "Understanding your users through interviews and data." },
      { step: "Information Architecture", desc: "Organizing content and navigation logically." },
      { step: "Wireframing", desc: "Low-fidelity layouts for structure validation." },
      { step: "Visual Design", desc: "High-fidelity designs with your brand identity." },
      { step: "Prototyping", desc: "Interactive prototypes for user testing." },
      { step: "Design Handoff", desc: "Developer-ready specs and design tokens." },
    ],
  },
  "seo-optimization": {
    title: "SEO Optimization",
    tagline: "Dominate search results",
    description: "Data-driven SEO strategies that boost your visibility, drive organic traffic, and improve conversions. We handle everything from technical SEO to content strategy and link building.",
    techStack: ["Google Search Console", "Ahrefs", "SEMrush", "Google Analytics", "Schema.org", "Core Web Vitals", "Screaming Frog", "Yoast"],
    benefits: ["Technical SEO audit", "Keyword research & strategy", "On-page optimization", "Content strategy", "Local SEO", "Monthly reporting & analytics"],
    process: [
      { step: "SEO Audit", desc: "Comprehensive analysis of your current SEO status." },
      { step: "Keyword Research", desc: "Identifying high-value target keywords." },
      { step: "On-Page Optimization", desc: "Optimizing content, meta tags, and structure." },
      { step: "Technical Fixes", desc: "Resolving crawl issues, speed, and mobile problems." },
      { step: "Content Creation", desc: "SEO-optimized content strategy and execution." },
      { step: "Monitor & Iterate", desc: "Track rankings and continuously improve." },
    ],
  },
  "react-native-development": {
    title: "React Native Development",
    tagline: "Cross-platform apps, native performance",
    description: "Build high-performance mobile apps for iOS and Android from a single codebase using React Native. Reduce development time and costs while delivering exceptional user experiences.",
    techStack: ["React Native", "Expo", "TypeScript", "Redux", "Firebase", "REST APIs", "Jest", "Detox"],
    benefits: ["Single codebase for iOS & Android", "Hot reload for fast development", "Native UI components", "Huge ecosystem & community", "Code sharing with web apps", "Cost-effective development"],
    process: [
      { step: "Planning", desc: "Define features, platforms, and technical requirements." },
      { step: "Design", desc: "Platform-specific UI/UX design." },
      { step: "Development", desc: "Building with React Native best practices." },
      { step: "Testing", desc: "Cross-platform testing on real devices." },
      { step: "Store Submission", desc: "Preparing and submitting to app stores." },
      { step: "Maintenance", desc: "Updates, performance monitoring, and support." },
    ],
  },
  "digital-marketing": {
    title: "Digital Marketing",
    tagline: "Grow your brand online",
    description: "Comprehensive digital marketing strategies that drive real results. From social media management and PPC advertising to content marketing and analytics, we help you reach and engage your target audience.",
    techStack: ["Google Ads", "Meta Ads", "Google Analytics", "HubSpot", "Mailchimp", "Hootsuite", "Canva", "LinkedIn Ads"],
    benefits: ["Social media management", "PPC advertising", "Content marketing", "Email marketing", "Conversion optimization", "ROI tracking & reporting"],
    process: [
      { step: "Strategy Development", desc: "Defining goals, audience, and channels." },
      { step: "Campaign Setup", desc: "Creating ad accounts, tracking, and assets." },
      { step: "Content Creation", desc: "Producing engaging content for all channels." },
      { step: "Campaign Launch", desc: "Launching campaigns with A/B testing." },
      { step: "Optimization", desc: "Continuous optimization based on performance data." },
      { step: "Reporting", desc: "Monthly performance reports with insights." },
    ],
  },
};

export default function ServiceDetail({ forceSlug }: { forceSlug?: string }) {
  const { slug: paramSlug } = useParams<{ slug: string }>();
  const slug = forceSlug || paramSlug;
  const service = slug ? serviceData[slug] : null;

  if (!service) {
    return (
      <div className="section-padding container-max text-center">
        <h1 className="text-3xl font-heading font-bold mb-4">Service Not Found</h1>
        <Link to="/services" className="text-primary hover:underline">← Back to Services</Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="section-padding relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
        </div>
        <div className="container-max relative z-10">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Link>
          <motion.h1 className="text-4xl sm:text-5xl font-heading font-bold mb-4" initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <span className="gradient-text">{service.title}</span>
          </motion.h1>
          <motion.p className="text-xl text-muted-foreground max-w-2xl" initial="hidden" animate="visible" variants={fadeUp} custom={1}>
            {service.tagline}
          </motion.p>
        </div>
      </section>

      {/* Description */}
      <section className="section-padding bg-card/50">
        <div className="container-max max-w-4xl">
          <motion.p className="text-lg text-muted-foreground leading-relaxed" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            {service.description}
          </motion.p>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="section-padding">
        <div className="container-max">
          <motion.h2 className="text-3xl font-heading font-bold mb-8 text-center" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            Technology Stack
          </motion.h2>
          <div className="flex flex-wrap justify-center gap-4">
            {service.techStack.map((tech, i) => (
              <motion.span key={tech} className="rounded-full border border-border bg-secondary px-5 py-2.5 text-sm font-medium text-foreground" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i * 0.5}>
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-card/50">
        <div className="container-max">
          <motion.h2 className="text-3xl font-heading font-bold mb-12 text-center" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            Our Process
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.process.map((step, i) => (
              <motion.div key={step.step} className="glow-card p-6" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <div className="text-4xl font-heading font-bold text-primary/20 mb-2">0{i + 1}</div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{step.step}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="container-max max-w-3xl">
          <motion.h2 className="text-3xl font-heading font-bold mb-8 text-center" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            Key Benefits
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.benefits.map((b, i) => (
              <motion.div key={b} className="flex items-center gap-3 p-4 glow-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm text-foreground">{b}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-card/50">
        <div className="container-max text-center">
          <h2 className="text-3xl font-heading font-bold mb-4">Ready to get started?</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">Let's discuss your {service.title.toLowerCase()} project today.</p>
          <Link to="/contact">
            <GradientButton variant="variant">Get Free Quote</GradientButton>
          </Link>
        </div>
      </section>
    </div>
  );
}
