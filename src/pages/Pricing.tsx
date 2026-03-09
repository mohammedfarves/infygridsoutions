import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GradientButton } from "@/components/ui/gradient-button";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { Sparkles, Briefcase, Building2, Check } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const plans = [
  {
    name: "Starter",
    description: "Perfect for small businesses & MVPs",
    price: "₹15,000",
    priceDesc: "starting",
    icon: Sparkles,
    popular: false,
    features: [
      "Single page website",
      "Responsive design",
      "Contact form integration",
      "Basic SEO setup",
      "1 month support",
    ],
    cta: "Get Started",
    ctaLink: "/contact",
  },
  {
    name: "Professional",
    description: "For growing businesses",
    price: "₹45,000",
    priceDesc: "starting",
    icon: Briefcase,
    popular: true,
    features: [
      "Multi-page website or app",
      "Custom UI/UX design",
      "Admin dashboard",
      "Payment integration",
      "API development",
      "3 months support",
    ],
    cta: "Start Project",
    ctaLink: "/contact",
  },
  {
    name: "Enterprise",
    description: "For large-scale solutions",
    price: "Custom",
    priceDesc: "pricing",
    icon: Building2,
    popular: false,
    features: [
      "Everything in Professional",
      "ERP / CRM systems",
      "AI & ML integration",
      "Cloud infrastructure",
      "Dedicated team",
      "12 months support",
    ],
    cta: "Contact Sales",
    ctaLink: "/contact",
  },
];

export default function Pricing() {
  return (
    <div>
      <BackgroundPaths title="Pricing Plans" buttonText="Contact Us" buttonLink="/contact" />

      <section className="section-padding">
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
              Find the plan that's <span className="gradient-text">right for you</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Every project is unique. Choose a starting point or get a custom quote.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                custom={i}
              >
                <div className={`relative rounded-[1.25rem] border-[0.75px] border-border p-1.5 h-full transition-transform duration-300 ${plan.popular ? "scale-[1.05] z-10 shadow-2xl shadow-primary/20 ring-1 ring-primary bg-background" : "hover:-translate-y-1 hover:shadow-xl"}`}>
                  {plan.popular && (
                    <div className="absolute top-0 inset-x-0 h-1 overflow-hidden rounded-t-[1.25rem]">
                      <div className="w-full h-full bg-gradient-to-r from-primary via-accent to-primary animate-shimmer bg-[length:200%_auto]" />
                    </div>
                  )}
                  <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={plan.popular ? 4 : 2} />
                  <div className={`relative flex flex-col h-full rounded-xl border-[0.75px] p-6 sm:p-8 ${plan.popular ? "bg-card/40 backdrop-blur-3xl pt-12" : "bg-background overflow-hidden"}`}>
                    {plan.popular && (
                      <div className="absolute top-0 left-0 w-full flex justify-center">
                        <span className="inline-block bg-primary text-primary-foreground text-[10px] font-bold px-8 py-1.5 rounded-b-lg uppercase tracking-wider shadow-sm">
                          Most Popular
                        </span>
                      </div>
                    )}

                    {/* Icon & Name */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <plan.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-heading font-bold text-foreground">{plan.name}</h3>
                        <p className="text-sm text-muted-foreground">{plan.description}</p>
                      </div>
                    </div>

                    <div className="w-full h-px bg-border mb-6" />

                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-heading font-bold text-foreground">{plan.price}</span>
                        <span className="text-sm text-muted-foreground">{plan.priceDesc}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex-1 space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-primary" />
                          </div>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA */}
                    <Link to={plan.ctaLink}>
                      <GradientButton
                        variant={plan.popular ? "variant" : "default"}
                        className="w-full"
                      >
                        {plan.cta}
                      </GradientButton>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* FAQ note */}
          <motion.div
            className="text-center mt-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <p className="text-muted-foreground mb-4">
              Have questions? We're happy to help with custom requirements.
            </p>
            <Link to="/contact">
              <GradientButton>Get Custom Quote</GradientButton>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
