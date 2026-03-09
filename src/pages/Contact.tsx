import { motion } from "framer-motion";
import { GradientButton } from "@/components/ui/gradient-button";
import { Mail, Phone, MapPin, Send, CheckCircle2, Sparkles, Loader2 } from "lucide-react";
import { useState, FormEvent, useCallback } from "react";
import { BackgroundPaths } from "@/components/ui/background-paths";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

function createConfetti() {
  const colors = [
    "hsl(190, 90%, 50%)",
    "hsl(220, 80%, 60%)",
    "hsl(190, 80%, 45%)",
    "hsl(160, 70%, 50%)",
    "hsl(280, 70%, 60%)",
    "hsl(40, 90%, 60%)",
  ];
  const container = document.createElement("div");
  container.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden";
  document.body.appendChild(container);

  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("div");
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 10 + 5;
    const left = Math.random() * 100;
    const delay = Math.random() * 0.5;
    const duration = Math.random() * 1.5 + 1.5;
    const rotation = Math.random() * 720 - 360;
    const shape = Math.random() > 0.5 ? "50%" : "0";

    piece.style.cssText = `
      position:absolute;
      top:-20px;
      left:${left}%;
      width:${size}px;
      height:${size}px;
      background:${color};
      border-radius:${shape};
      opacity:1;
      animation:confetti-fall ${duration}s ease-in ${delay}s forwards;
      transform:rotate(0deg);
    `;
    container.appendChild(piece);
  }

  // Add keyframes if not present
  if (!document.getElementById("confetti-style")) {
    const style = document.createElement("style");
    style.id = "confetti-style";
    style.textContent = `
      @keyframes confetti-fall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(${Math.random() * 720}deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  setTimeout(() => container.remove(), 4000);
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = useCallback((e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      createConfetti();
      setTimeout(() => setSubmitted(false), 5000);
    }, 800);
  }, []);

  return (
    <div className="relative bg-background">
      <BackgroundPaths title="Get In Touch" buttonText="Send Message" buttonLink="/contact" />

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Contact Info */}
            <motion.div className="space-y-8" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <div>
                <h2 className="text-2xl font-heading font-bold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <a href="mailto:support@infygrid.in" className="glow-card flex items-center gap-4 p-5">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium text-foreground">support@infygrid.in</p>
                    </div>
                  </a>
                  <a href="tel:+918825445211" className="glow-card flex items-center gap-4 p-5">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium text-foreground">+91 8825445211</p>
                    </div>
                  </a>
                  <div className="glow-card flex items-center gap-4 p-5">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium text-foreground">Tamil Nadu, India</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="glow-card overflow-hidden h-64 rounded-2xl relative">
                <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 pointer-events-none mix-blend-overlay z-10" />
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.123456789!2d80.2707!3d13.0827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sTamil+Nadu!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  className="grayscale hover:grayscale-0 transition-all duration-700 opacity-80"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Office Location"
                />
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <div className="glow-card p-8">
                <h2 className="text-2xl font-heading font-bold mb-6">Send Us a Message</h2>
                {submitted ? (
                  <motion.div
                    className="flex flex-col items-center justify-center py-16 text-center"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  >
                    <motion.div
                      className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 border-2 border-primary/30"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <CheckCircle2 className="w-10 h-10 text-primary" />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="flex items-center gap-2 justify-center mb-3">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <h3 className="font-heading font-bold text-2xl text-foreground">Message Sent!</h3>
                        <Sparkles className="w-5 h-5 text-primary" />
                      </div>
                      <p className="text-muted-foreground mb-4">Thank you for reaching out to us.</p>
                      <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary font-medium">
                        <CheckCircle2 className="w-4 h-4" />
                        We'll get back to you within 24 hours
                      </div>
                    </motion.div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1.5 block">Name</label>
                        <input type="text" required disabled={isSubmitting} className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all disabled:opacity-70" placeholder="Your name" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
                        <input type="email" required disabled={isSubmitting} className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all disabled:opacity-70" placeholder="your@email.com" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Subject</label>
                      <input type="text" required disabled={isSubmitting} className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all disabled:opacity-70" placeholder="Project inquiry" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
                      <textarea required disabled={isSubmitting} rows={5} className="w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none disabled:opacity-70" placeholder="Tell us about your project..." />
                    </div>
                    <GradientButton variant="variant" type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending...</>
                      ) : (
                        <><Send className="w-4 h-4 mr-2" /> Send Message</>
                      )}
                    </GradientButton>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
