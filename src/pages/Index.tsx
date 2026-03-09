import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GradientButton } from "@/components/ui/gradient-button";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { TestimonialCarousel } from "@/components/ui/testimonial-carousel";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import DisplayCards from "@/components/ui/display-cards";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";
import { InteractiveRobotSpline } from "@/components/ui/interactive-3d-robot";
import { WordRotate } from "@/components/ui/word-rotate";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { LampHero } from "@/components/LampHero";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { Avatar, AvatarImage } from "@/components/ui/avatar";


import {
  Globe, Smartphone, Code2, Database, Palette, Search, ArrowRight,
  Zap, Shield, Users, TrendingUp, CheckCircle2, ChevronDown, Sparkles, Cpu, Layers
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const }
  }),
};

const testimonials = [
  {
    name: "Arun Prakash",
    role: "Founder, AGS Healthy Foods",
    avatar: "/clients/agceo.jpeg",
    companyLogo: "/clients/AG Healthy Food.png",
    review:
      "InfyGrid built our ecommerce website exactly how we wanted. The website is fast and modern.",
  },
  {
    name: "Krishna Kumar",
    role: "Owner, Sri Krishna Digital World",
    avatar: "/clients/skimg.jpeg",
    companyLogo: "/clients/logokrishna.PNG",
    review:
      "Our digital store website created by InfyGrid improved our online visibility.",
  },
  {
    name: "Jagan",
    role: "Professional Violin Artist",
    avatar: "/clients/violinceo.jpeg",
    companyLogo: "/clients/sri.png",
    review:
      "InfyGrid designed a beautiful portfolio website for me.",
  },
];

const services = [
  { icon: Globe, title: "Website Development", desc: "Custom, responsive websites built with latest tech.", path: "/services/website-development" },
  { icon: Smartphone, title: "Mobile App Development", desc: "Native & cross-platform mobile applications.", path: "/services/mobile-app-development" },
  { icon: Code2, title: "Software Development", desc: "Scalable enterprise software solutions.", path: "/services/software-development" },
  { icon: Database, title: "ERP Solutions", desc: "Streamlined business process management.", path: "/services/erp-solutions" },
  { icon: Palette, title: "UI/UX Design", desc: "Beautiful, intuitive user experiences.", path: "/services/ui-ux-design" },
  { icon: Search, title: "SEO Optimization", desc: "Boost your visibility and organic traffic.", path: "/services/seo-optimization" },
  { icon: Smartphone, title: "React Native Dev", desc: "Cross-platform apps with React Native.", path: "/services/react-native-development" },
  { icon: TrendingUp, title: "Digital Marketing", desc: "Data-driven marketing strategies.", path: "/services/digital-marketing" },
];

const projects = [
  { title: "AGS Healthy Foods", industry: "Food & Wellness", desc: "E-commerce platform for organic health products." },
  { title: "Sri Krishna Digital World", industry: "Retail & Electronics", desc: "Digital storefront for electronics retailer." },
  { title: "BSET Trust Organization", industry: "Non-Profit", desc: "Trust management and donation platform." },
  { title: "Violin Sri Jagan Portfolio", industry: "Arts & Entertainment", desc: "Artist portfolio with media gallery." },
  { title: "EBAT AI Drone Technology", industry: "Technology & AI", desc: "AI-powered drone management system." },
  { title: "CyberGuard Security Suite", industry: "Cybersecurity", desc: "Enterprise security monitoring dashboard." },
];


const whyChoose = [
  { icon: Zap, title: "Lightning Fast Delivery", desc: "We deliver projects on time without compromising quality.", color: "from-amber-500/20 to-yellow-500/20", iconColor: "text-amber-500" },
  { icon: Shield, title: "Secure & Reliable", desc: "Enterprise-grade security built into every solution.", color: "from-emerald-500/20 to-green-500/20", iconColor: "text-emerald-500" },
  { icon: Users, title: "Dedicated Team", desc: "Expert developers assigned exclusively to your project.", color: "from-blue-500/20 to-indigo-500/20", iconColor: "text-blue-500" },
  { icon: TrendingUp, title: "Growth Focused", desc: "Solutions designed to scale with your business.", color: "from-purple-500/20 to-pink-500/20", iconColor: "text-purple-500" },
];

const iconSlugs = [
  "typescript", "javascript", "react", "html5", "css3", "nodedotjs",
  "nextdotjs", "postgresql", "firebase", "docker", "git", "github",
  "figma", "tailwindcss", "python", "flutter", "amazonaws", "mongodb",
];

const heroDisplayCards = [
  {
    icon: <Sparkles className="size-4 text-primary" />,
    title: "Web Solutions",
    description: "Modern, responsive websites",
    date: "React + Next.js",
    titleClassName: "text-primary",
    className: "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <Cpu className="size-4 text-primary" />,
    title: "AI & Automation",
    description: "Intelligent business systems",
    date: "Python + TensorFlow",
    titleClassName: "text-primary",
    className: "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
  },
  {
    icon: <Layers className="size-4 text-primary" />,
    title: "Mobile Apps",
    description: "Cross-platform excellence",
    date: "React Native + Flutter",
    titleClassName: "text-primary",
    className: "[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10",
  },
];

const processSteps = [
  { num: "01", title: "Discovery", desc: "We understand your business goals and requirements." },
  { num: "02", title: "Design", desc: "Creating wireframes and visual designs for approval." },
  { num: "03", title: "Development", desc: "Building your solution with cutting-edge technology." },
  { num: "04", title: "Deployment", desc: "Launch, monitor, and provide ongoing support." },
];

const faqs = [
  { q: "How long does a typical project take?", a: "Project timelines vary from 2-12 weeks depending on complexity. We provide detailed timelines during the discovery phase." },
  { q: "Do you provide ongoing support?", a: "Yes, we offer maintenance and support packages to keep your solution running smoothly after launch." },
  { q: "What technologies do you specialize in?", a: "We specialize in React, Next.js, React Native, Node.js, Python, Flutter, and various cloud platforms." },
  { q: "Can you work with our existing tech stack?", a: "Absolutely. We're flexible and can integrate with most existing technology ecosystems." },
];

export default function Index() {
  return (
    <div className="overflow-hidden">

      {/* Hero */}
      <HeroGeometric
        badge="Smart Digital Solutions"
        title1="Building"
        title2={
          <span className="flex flex-col items-center mt-0 sm:mt-2">
            <WordRotate
              words={["Scalable", "Intelligent", "Innovative", "Custom"]}
              className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] pb-1 sm:pb-2"
            />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 text-4xl sm:text-6xl md:text-8xl pb-1">
              Digital Solutions
            </span>
          </span>
        }
        description="InfyGrid provides cutting-edge solutions in web development, mobile apps, software, and AI-powered systems to help businesses grow in the digital era."
      >
        <Link to="/contact">
          <GradientButton variant="variant">Get Started</GradientButton>
        </Link>
        <Link to="/projects">
          <GradientButton>View Projects</GradientButton>
        </Link>
      </HeroGeometric>

      {/* Services - 3D Tablet Scroll */}
      <section className="relative z-10">
        <ContainerScroll
          titleComponent={
            <div className="text-center">
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">Our Services</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">End-to-end digital solutions tailored for your business growth.</p>
            </div>
          }
        >
          <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-5 p-1 sm:p-2 md:p-4 h-full content-stretch">
            {services.slice(0, 4).map((s) => (
              <Link to={s.path} key={s.title} className="block h-full">
                <div className="relative rounded-lg sm:rounded-xl border-[0.75px] border-border p-1 sm:p-1.5 h-full">
                  <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                  <div className="relative rounded-md sm:rounded-lg bg-background p-2 sm:p-3 md:p-5 flex flex-col items-center text-center gap-1 sm:gap-2 md:gap-3 h-full justify-center">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <s.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary" />
                    </div>
                    <h3 className="font-heading font-semibold text-foreground text-[10px] sm:text-xs md:text-sm leading-tight">{s.title}</h3>
                    <p className="text-[9px] md:text-xs text-muted-foreground leading-tight hidden sm:block">{s.desc}</p>
                    <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] md:text-xs text-primary font-medium">
                      Learn more <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </ContainerScroll>
        <div className="text-center -mt-20 md:-mt-32 pb-16">
          <Link to="/services">
            <GradientButton>View All Services</GradientButton>
          </Link>
        </div>
      </section>
{/* Trusted Partners */}
<section className="section-padding relative z-10">
  <div className="container-max">

    <motion.div
      className="text-center mb-10"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      custom={0}
    >
      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
        Our Trusted Partners
      </h2>
      <p className="text-muted-foreground max-w-xl mx-auto">
        We collaborate with industry leaders to deliver the best solutions.
      </p>
    </motion.div>

    <motion.div
      className="flex flex-wrap items-center justify-center gap-8 sm:gap-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      custom={1}
    >
      {[
        {
          name: "AG Healthy Foods",
          logo: "/clients/AG Healthy Food.png",
        },
        {
          name: "JM Consultancy",
          logo: "/clients/jmlogo.png",
        },
        {
          name: "Krishna Digital World",
          logo: "/clients/logokrishna.PNG",
        },
        {
          name: "Lumina Trust",
          logo: "/clients/lumina_trust_logo_hd_transparent.png",
        },
      ].map((partner) => (
        <div
          key={partner.name}
          className="flex items-center justify-center w-28 h-20 sm:w-32 sm:h-24 rounded-xl border border-border bg-background p-4 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300"
        >
          <img
            src={partner.logo}
            alt={partner.name}
            className="max-w-full max-h-full object-contain"
            loading="lazy"
          />
        </div>
      ))}
    </motion.div>

  </div>
</section>

   {/* Why Choose Us */}
<section className="section-padding relative z-10">
  <div className="container-max">

    <motion.div
      className="text-center mb-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      custom={0}
    >
      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
        Why Choose <span className="gradient-text">InfyGrid</span>
      </h2>

      <p className="text-muted-foreground max-w-xl mx-auto">
        We combine innovation, performance, and reliability to build
        digital solutions that truly scale your business.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

      {whyChoose.map((item, i) => (
        <motion.div
          key={item.title}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={i}
          className="group relative"
        >

          <div className="relative rounded-2xl border border-border/50 bg-card/40 backdrop-blur-xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">

            {/* Icon */}
            <div
              className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-6 transition-transform duration-300 group-hover:scale-110`}
            >
              <item.icon className={`w-7 h-7 ${item.iconColor}`} />
            </div>

            {/* Title */}
            <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-sm text-muted-foreground leading-relaxed">
              {item.desc}
            </p>

          </div>

        </motion.div>
      ))}

    </div>

  </div>
</section>

      {/* Tech Stack with IconCloud */}
      <section className="section-padding bg-card/50 relative z-10">
        <div className="container-max">
          <motion.div className="text-center mb-8" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">Technologies We Use</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Modern tools and frameworks for robust solutions.</p>
          </motion.div>
          <motion.div
            className="flex justify-center"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
          >
            <div className="relative flex size-full max-w-lg items-center justify-center overflow-hidden rounded-2xl border border-border bg-background px-10 pb-10 pt-4">
              <IconCloud iconSlugs={iconSlugs} />
            </div>
          </motion.div>
        </div>
      </section>

{/* Process */}
<section className="section-padding relative z-10">
  <div className="container-max px-4 sm:px-6 lg:px-8">

    <motion.div
      className="text-center mb-20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      custom={0}
    >
      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
        Our <span className="gradient-text">Process</span>
      </h2>

      <p className="text-muted-foreground max-w-xl mx-auto">
        A proven workflow that ensures every project is delivered
        efficiently with exceptional quality.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">

      {/* Timeline line */}
      <div className="hidden lg:block absolute top-[52px] left-[8%] right-[8%] h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"/>

      {processSteps.map((step, i) => (
        <motion.div
          key={step.num}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={i}
          className="relative group"
        >

          <div className="relative rounded-2xl border border-border/40 bg-card/40 backdrop-blur-xl p-8 lg:p-10 transition-all duration-300 hover:border-primary/30 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10">

            {/* Step Number */}
            <div className="absolute -top-6 left-6 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent text-white flex items-center justify-center font-bold shadow-lg">
              {step.num}
            </div>

            {/* Title */}
            <h3 className="font-heading font-semibold text-xl lg:text-2xl mt-6 mb-3 text-foreground">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">
              {step.desc}
            </p>

          </div>

        </motion.div>
      ))}

    </div>

  </div>
</section>

{/* Projects */}
<section className="section-padding bg-card/50 relative z-10">
  <div className="container-max">

    <motion.div
      className="text-center mb-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      custom={0}
    >
      <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
        Featured Projects
      </h2>

      <p className="text-muted-foreground max-w-xl mx-auto">
        Some of our recent work that we're proud of.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

      {[
        {
          title: "AGS Healthy Foods",
          industry: "Food & Wellness",
          desc: "E-commerce platform for organic health products.",
          image: "/projectimg/5.png",
        },
        {
          title: "Sri Krishna Digital World",
          industry: "Retail & Electronics",
          desc: "Digital storefront for electronics retailer.",
          image: "/projectimg/1.png",
        },
     {
          title: "Lumina Trust",
          industry: "NGO Trust",
          desc: "Lumina Trust is a non-profit organization dedicated.",
          image: "/projectimg/9.png",
        },
        {
          title: "Violin Sri Jagan Portfolio",
          industry: "Arts & Entertainment",
          desc: "Artist portfolio with media gallery.",
          image: "/projectimg/3.png",
        },
      ].map((p, i) => (

        <motion.div
          key={p.title}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={i}
        >

          <div className="relative rounded-[1.25rem] border-[0.75px] border-border p-2 group">

            <GlowingEffect
              spread={40}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={2}
            />

            <div className="relative overflow-hidden rounded-xl border-[0.75px] bg-background">

              {/* Project Image */}
              <div className="w-full h-48 overflow-hidden rounded-t-xl">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Project Content */}
              <div className="p-6">

                <span className="inline-block text-xs font-medium text-primary bg-primary/10 rounded-full px-3 py-1 mb-3">
                  {p.industry}
                </span>

                <h3 className="font-heading font-semibold text-foreground mb-2 text-lg">
                  {p.title}
                </h3>

                <p className="text-sm text-muted-foreground line-clamp-2">
                  {p.desc}
                </p>

              </div>

            </div>
          </div>

        </motion.div>

      ))}

    </div>

    <div className="text-center mt-10">
      <Link to="/projects">
        <GradientButton>View All Projects</GradientButton>
      </Link>
    </div>

  </div>
</section>
    {/* Testimonials */}
    <section className="section-padding relative z-10">
      <div className="container-max">
        <TestimonialCarousel
          title="What Our Clients Say"
          description="Trusted by businesses across India and beyond"
          testimonials={testimonials}
        />
      </div>
</section>

      {/* FAQ */}
      <section className="section-padding relative z-10">
        <div className="container-max max-w-3xl">
          <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">Frequently Asked Questions</h2>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.details key={i} className="group glow-card p-6 cursor-pointer" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <summary className="flex items-center justify-between font-heading font-semibold text-foreground list-none">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Marquee Showcase */}
      <section className="section-padding bg-card/50 relative z-10">
        <div className="container-max">
          <motion.div className="text-center mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">Visual Showcase</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">A glimpse of our creative work and technology expertise.</p>
          </motion.div>
          <ThreeDMarquee
           images={[
                  "/Imps/img1.jpg",
                  "/Imps/img2.jpg",
                  "/Imps/img3.jpg",
                  "/Imps/img4.jpg",
                  "/Imps/img5.jpg",
                  "/Imps/img6.jpg",
                  "/Imps/img7.jpg",
                  "/Imps/img8.jpg",
                  "/Imps/img9.jpg",
                  "/Imps/img10.jpg",
                  "/Imps/img11.jpg",
                  "/Imps/img12.png",
                  ]}
          />
        </div>
      </section>

      {/* 3D Robot Chat Assistant */}
      <section className="section-padding relative z-10">
        <div className="container-max">
          <motion.div className="text-center mb-8" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4">
              Meet Our <span className="gradient-text">AI Assistant</span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">Interact with our 3D robot — a symbol of our passion for cutting-edge technology.</p>
          </motion.div>
          <motion.div
            className="w-full max-w-3xl mx-auto h-[400px] sm:h-[500px] rounded-2xl overflow-hidden border border-border bg-background"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
          >
            <InteractiveRobotSpline
              scene="https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode"
              className="w-full h-full"
            />
          </motion.div>
        </div>
      </section>

      {/* Modern CTA */}
      <section className="section-padding relative z-10 w-full overflow-hidden mb-12">
        <div className="container-max">
          <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 border border-border p-8 md:p-16 text-center shadow-sm">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            <motion.div className="relative z-10 max-w-2xl mx-auto" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} custom={0}>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 tracking-tight">
                Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Transform?</span>
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
                Let's discuss how InfyGrid can help you achieve your digital goals. Get a free consultation today.
              </p>
              <Link to="/contact">
                <GradientButton variant="variant" className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">Get Free Consultation</GradientButton>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
