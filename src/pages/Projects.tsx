import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GradientButton } from "@/components/ui/gradient-button";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { AnimatedFolder, portfolioData } from "@/components/ui/3d-folder";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { CardStack, CardStackItem } from "@/components/ui/card-stack";
import { ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const projects = [
  {
    title: "AGS Healthy Foods",
    industry: "Food & Wellness",
    desc: "E-commerce platform for organic health products with integrated payment and delivery tracking.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    results: "200% increase in online sales within 3 months.",
    slug: "ags-healthy-foods",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    title: "Sri Krishna Digital World",
    industry: "Retail & Electronics",
    desc: "Digital storefront with product catalog, online ordering, and inventory management system.",
    tech: ["Next.js", "PostgreSQL", "AWS"],
    results: "Streamlined operations and 150+ daily orders processed.",
    slug: "sri-krishna-digital-world",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80",
  },
  {
    title: "BSET Trust Organization",
    industry: "Non-Profit",
    desc: "Trust management platform with donation tracking, event management, and volunteer coordination.",
    tech: ["React", "Firebase", "Tailwind CSS"],
    results: "3x increase in online donations and volunteer sign-ups.",
    slug: "bset-trust-organization",
    image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800&q=80",
  },
  {
    title: "Violin Sri Jagan Portfolio",
    industry: "Arts & Entertainment",
    desc: "Artist portfolio website with media gallery, event bookings, and music streaming integration.",
    tech: ["React", "Node.js", "AWS S3"],
    results: "Professional online presence reaching global audience.",
    slug: "violin-sri-jagan-portfolio",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
  },
  {
    title: "EBAT AI Drone Technology",
    industry: "Technology & AI",
    desc: "AI-powered drone management system with real-time monitoring, analytics, and automated reporting.",
    tech: ["Python", "React", "TensorFlow", "AWS"],
    results: "Automated 80% of manual drone monitoring tasks.",
    slug: "ebat-ai-drone-technology",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80",
  },
  {
    title: "CyberGuard Security Suite",
    industry: "Cybersecurity",
    desc: "Enterprise security monitoring dashboard with threat detection, incident response, and compliance tracking.",
    tech: ["React", "Node.js", "Docker", "PostgreSQL"],
    results: "Real-time threat detection with 99.9% uptime.",
    slug: "cyberguard-security-suite",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
  },
];

const cardStackItems: CardStackItem[] = [
  {
    id: 1,
    title: "AGS Healthy Foods",
    description: "E-commerce platform for organic health products",
    imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    id: 2,
    title: "Sri Krishna Digital World",
    description: "Digital storefront with product catalog & inventory management",
    imageSrc: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80",
  },
  {
    id: 3,
    title: "BSET Trust Organization",
    description: "Trust management platform with donation tracking",
    imageSrc: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800&q=80",
  },
  {
    id: 4,
    title: "Violin Sri Jagan Portfolio",
    description: "Artist portfolio with media gallery & event bookings",
    imageSrc: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
  },
  {
    id: 5,
    title: "EBAT AI Drone Technology",
    description: "AI-powered drone management system",
    imageSrc: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80",
  },
  {
    id: 6,
    title: "CyberGuard Security Suite",
    description: "Enterprise security monitoring dashboard",
    imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
  },
];

export default function Projects() {
  return (
    <div>
      <BackgroundPaths title="Our Projects" buttonText="Contact Us" buttonLink="/contact" />

      <section className="section-padding">
        <div className="container-max">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-16"
          >
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-center mb-8">
              Featured <span className="gradient-text">Work</span>
            </h2>
            <CardStack
              items={cardStackItems}
              autoAdvance
              intervalMs={3500}
              cardWidth={480}
              cardHeight={300}
              overlap={0.7}
              spreadDeg={20}
              depthPx={80}
              maxVisible={3}
              className="max-w-4xl mx-auto"
            />
          </motion.div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-max">
          {/* 3D Folder Showcase (Browse by Category) */}
          <motion.div className="mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-center mb-12">
              Browse by <span className="gradient-text">Category</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-12">
              {portfolioData.slice(0, 4).map((folder, i) => (
                <motion.div key={folder.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                  <AnimatedFolder
                    title={folder.title}
                    projects={folder.projects}
                    gradient={folder.gradient}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Project Grid with GlowingEffect */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p, i) => (
              <motion.div key={p.slug} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <div className="relative rounded-[1.25rem] border-[0.75px] border-border p-2 h-full group">
                  <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                  <div className="relative overflow-hidden rounded-xl border-[0.75px] bg-background h-full cursor-pointer">
                    <div className="h-48 group relative overflow-hidden bg-muted">
                      <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                        <span className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-medium px-4 py-2 rounded-full text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg shadow-primary/20">
                          View details <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background/90 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-300" />
                    </div>
                    <div className="p-6">
                      <span className="inline-block text-xs font-medium text-primary bg-primary/10 rounded-full px-3 py-1 mb-3">{p.industry}</span>
                      <h3 className="font-heading font-semibold text-xl text-foreground mb-2">{p.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{p.desc}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {p.tech.map((t) => (
                          <span key={t} className="text-xs bg-secondary rounded-full px-2.5 py-1 text-muted-foreground">{t}</span>
                        ))}
                      </div>
                      <p className="text-xs text-primary font-medium">📈 {p.results}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <h2 className="text-2xl font-heading font-bold mb-4">Have a project in mind?</h2>
            <Link to="/contact">
              <GradientButton variant="variant">Let's Talk</GradientButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
