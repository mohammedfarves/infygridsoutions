import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GradientButton } from "@/components/ui/gradient-button";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const projectsData: Record<string, {
    title: string; industry: string; desc: string;
    tech: string[]; results: string; image: string;
}> = {
    "ags-healthy-foods": {
        title: "AGS Healthy Foods",
        industry: "Food & Wellness",
        desc: "E-commerce platform for organic health products with integrated payment and delivery tracking.",
        tech: ["React", "Node.js", "MongoDB", "Stripe"],
        results: "200% increase in online sales within 3 months.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    },
    "sri-krishna-digital-world": {
        title: "Sri Krishna Digital World",
        industry: "Retail & Electronics",
        desc: "Digital storefront with product catalog, online ordering, and inventory management system.",
        tech: ["Next.js", "PostgreSQL", "AWS"],
        results: "Streamlined operations and 150+ daily orders processed.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80",
    },
    "bset-trust-organization": {
        title: "BSET Trust Organization",
        industry: "Non-Profit",
        desc: "Trust management platform with donation tracking, event management, and volunteer coordination.",
        tech: ["React", "Firebase", "Tailwind CSS"],
        results: "3x increase in online donations and volunteer sign-ups.",
        image: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800&q=80",
    },
    "violin-sri-jagan-portfolio": {
        title: "Violin Sri Jagan Portfolio",
        industry: "Arts & Entertainment",
        desc: "Artist portfolio website with media gallery, event bookings, and music streaming integration.",
        tech: ["React", "Node.js", "AWS S3"],
        results: "Professional online presence reaching global audience.",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    },
    "ebat-ai-drone-technology": {
        title: "EBAT AI Drone Technology",
        industry: "Technology & AI",
        desc: "AI-powered drone management system with real-time monitoring, analytics, and automated reporting.",
        tech: ["Python", "React", "TensorFlow", "AWS"],
        results: "Automated 80% of manual drone monitoring tasks.",
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80",
    },
    "cyberguard-security-suite": {
        title: "CyberGuard Security Suite",
        industry: "Cybersecurity",
        desc: "Enterprise security monitoring dashboard with threat detection, incident response, and compliance tracking.",
        tech: ["React", "Node.js", "Docker", "PostgreSQL"],
        results: "Real-time threat detection with 99.9% uptime.",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    },
};

export default function ProjectDetail() {
    const { slug } = useParams<{ slug: string }>();
    const project = slug ? projectsData[slug] : null;

    if (!project) {
        return (
            <div className="section-padding container-max text-center min-h-[60vh] flex flex-col items-center justify-center">
                <h1 className="text-3xl font-heading font-bold mb-4">Project Not Found</h1>
                <Link to="/projects" className="text-primary hover:underline">← Back to Projects</Link>
            </div>
        );
    }

    return (
        <div>
            <section className="section-padding pt-32 pb-16 relative">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[128px]" />
                </div>
                <div className="container-max relative z-10">
                    <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Projects
                    </Link>
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                                {project.industry}
                            </span>
                            <motion.h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-bold mb-6" initial="hidden" animate="visible" variants={fadeUp} custom={0}>
                                {project.title}
                            </motion.h1>
                            <motion.p className="text-xl text-muted-foreground mb-8" initial="hidden" animate="visible" variants={fadeUp} custom={1}>
                                {project.desc}
                            </motion.p>

                            <motion.div className="mb-8" initial="hidden" animate="visible" variants={fadeUp} custom={2}>
                                <h3 className="text-xl font-heading font-bold mb-4">Key Results</h3>
                                <div className="flex items-start gap-3 p-4 bg-card/50 rounded-xl border border-border">
                                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                                    <span className="text-lg text-foreground">{project.results}</span>
                                </div>
                            </motion.div>
                        </div>

                        <motion.div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-border/50 shadow-2xl" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.3 }}>
                            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                        </motion.div>
                    </div>
                </div>
            </section>

            <section className="section-padding bg-card/30 border-y border-border/50">
                <div className="container-max text-center">
                    <h2 className="text-3xl font-heading font-bold mb-8">Technologies Used</h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        {project.tech.map((t, i) => (
                            <motion.span key={t} className="px-6 py-3 bg-background border border-border rounded-full text-sm font-medium shadow-sm" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i * 0.1}>
                                {t}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section-padding text-center">
                <div className="container-max max-w-2xl">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Want to build something similar?</h2>
                    <p className="text-lg text-muted-foreground mb-8">Let's discuss how we can bring your ideas to life with our expertise.</p>
                    <Link to="/contact">
                        <GradientButton variant="variant">Start a Project</GradientButton>
                    </Link>
                </div>
            </section>
        </div>
    );
}
