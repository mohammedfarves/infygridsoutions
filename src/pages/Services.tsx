import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { Globe, Smartphone, Code2, Database, Palette, Search, TrendingUp, ArrowRight, Lightbulb, PenTool, Braces, ShieldCheck, Rocket } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const services = [
  { icon: Globe, title: "Web Development", desc: "Crafting high-performance, pixel-perfect websites and enterprise dashboards using the latest MERN stack technologies.", path: "/services/website-development" },
  { icon: Smartphone, title: "Mobile App Development", desc: "Building high-performance native and cross-platform apps for iOS and Android.", path: "/services/mobile-app-development" },
  { icon: Code2, title: "Software Development", desc: "Bespoke software solutions engineered to solve complex business problems.", path: "/services/software-development" },
  { icon: Database, title: "ERP & CRM Solutions", desc: "Centralized business management systems designed to streamline operations, manage resources, and enhance productivity.", path: "/services/erp-solutions" },
  { icon: Palette, title: "UI/UX & Branding", desc: "Creating visually stunning and intuitive user experiences that forge strong connections between brands and people.", path: "/services/ui-ux-design" },
  { icon: Search, title: "SEO Optimization", desc: "Dominating search engine results with advanced technical SEO and white-hat strategies to boost organic traffic.", path: "/services/seo-optimization" },
  { icon: TrendingUp, title: "Digital Marketing", desc: "Data-driven marketing strategies to amplify your brand presence and drive measurable growth through ROI-focused campaigns.", path: "/services/digital-marketing" },
];

const processSteps = [
  { title: "Discovery & Strategy", num: "01", icon: Lightbulb, desc: "We deep dive into your business model, understand your current challenges, and define clear, measurable goals. This phase culminates in a comprehensive project roadmap." },
  { title: "UI/UX Design", num: "02", icon: PenTool, desc: "Our design team transforms concepts into interactive prototypes. We focus on user journeys, ensuring every interaction is intuitive and visually aligned with your brand." },
  { title: "Development & Engineering", num: "03", icon: Braces, desc: "Our developers write clean, scalable code based on the approved designs. We work in Agile sprints, keeping you updated with frequent, playable builds." },
  { title: "Testing & Quality Assurance", num: "04", icon: ShieldCheck, desc: "Rigorous testing across multiple devices and environments ensures your product is bug-free, secure, and performs optimally under load." },
  { title: "Launch & Optimization", num: "05", icon: Rocket, desc: "We handle the deployment process smoothly. Post-launch, we monitor analytics and user feedback to ensure the product meets all stated objectives." }
];

export default function Services() {
  return (
    <div className="overflow-hidden">
      <BackgroundPaths title="Our Services" buttonText="View Projects" buttonLink="/projects" />

      <section className="section-padding">
        <div className="container-max">
          <motion.div className="text-center max-w-3xl mx-auto mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Comprehensive Solutions</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6">Expert Digital Engineering</h2>
            <div className="space-y-4 text-muted-foreground text-lg">
              <p>
                We craft robust, high-performance solutions tailored to solve complex business problems. Our team of senior engineers and designers work collaboratively to ensure every project not only meets but exceeds industry standards.
              </p>
              <p>
                From initial architecture design to final deployment and scaling, our comprehensive suite of services covers the entire product lifecycle. We leverage cutting-edge technologies and proven methodologies to deliver scalable, secure, and user-centric applications that drive real business growth.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div key={service.title} className="h-full" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <div className="relative rounded-[1.25rem] border-[0.75px] border-border p-2 h-full group">
                  <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                  <div className="relative flex flex-col items-start gap-4 overflow-hidden rounded-xl border-[0.75px] bg-background p-6 md:p-8 h-full z-10">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-2">
                      <service.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-xl font-heading font-bold group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed flex-grow">
                      {service.desc}
                    </p>
                    <Link to={service.path} className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors mt-4">
                      Explore Service <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-accent/5">
        <div className="container-max">
          <motion.div className="text-center max-w-2xl mx-auto mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Our Process</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold">How We Bring Your Ideas to Life</h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative border-l-2 border-primary/20 ml-6 md:ml-10">
              {processSteps.map((step, i) => (
                <motion.div key={step.num} className="relative pl-10 md:pl-16 pb-12 last:pb-0" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                  <div className="absolute -left-[25px] top-0 w-12 h-12 bg-background border-2 border-primary rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(var(--primary-rgb),0.3)]">
                    <span className="font-heading font-bold text-primary">{step.num}</span>
                  </div>
                  <div className="bg-card p-6 md:p-8 rounded-[1.25rem] border-[0.75px] border-border hover:border-primary/50 transition-colors shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <step.icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-heading font-bold">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
