import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { LayeredText } from "@/components/ui/layered-text";
import { Code2, Server, Smartphone, Search } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const techStack = [
  { icon: Code2, title: "Full-Stack Excellence", desc: "MERN & PERN stacks for fast, secure, scalable single-page applications." },
  { icon: Server, title: "Enterprise PHP & Laravel", desc: "Robust backend logic and complex database management." },
  { icon: Smartphone, title: "Mobile Mastery", desc: "React Native for high-performance iOS and Android applications." },
  { icon: Search, title: "Advanced SEO", desc: "Deep understanding of core web vitals and semantic search." },
];

export default function About() {
  return (
    <div className="overflow-hidden">
      <BackgroundPaths title="About InfyGrid" buttonText="Start Your Journey" buttonLink="/contact" />

      {/* The Story */}
      <section className="section-padding">
        <div className="container-max max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">The Story of InfyGrid Solutions</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-8">From Student Dreams to Global Digital Agency</h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                <strong>Who We Are: A Legacy of Innovation in Nagapattinam</strong>
              </p>
              <p>
                InfyGrid Solutions is not just another software company; we are a testament to the power of youth, ambition, and technical excellence. Founded in 2025 in the vibrant coastal town of Nagapattinam, Tamil Nadu, our journey began in the classrooms of local colleges. A group of passionate students, driven by a shared vision of bringing high-end digital solutions to local and global businesses, decided to challenge the status quo. What started as a collective of freelance developers has quickly evolved into an MSME and TNStartup registered enterprise known for its reliability and creative flair.
              </p>
              <p>
                Our identity is deeply rooted in Nagapattinam. We believe that talent knows no geographical boundaries, and our mission is to put Nagapattinam on the global technology map. At InfyGrid Solutions, we combine the raw energy of student innovation with the disciplined execution of seasoned professionals. This unique blend allows us to approach problems from fresh angles while ensuring our solutions are robust, scalable, and secure.
              </p>
              <p>
                We are often confused with "InfiGrid," but the name InfyGrid Solutions carries a specific meaning for us. The "Infy" stands for infinity—representing our boundless creativity and search for perfection. The "Grid" symbolizes the structured, interconnected systems we build for our clients. Together, they form a brand that stands for limitless possibilities built on a solid foundation of engineering.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Layered Text */}
      <section className="w-full bg-background border-y border-border/10 overflow-hidden">
        <LayeredText />
      </section>

      {/* Mission */}
      <section className="section-padding bg-primary/5">
        <div className="container-max max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-8">Our Mission: Empowering Growth Through Technology</h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                At InfyGrid Solutions in Nagapattinam, our mission is simple yet profound: to empower businesses of all sizes to thrive in the digital age. We understand that for many business owners in Tamil Nadu, the digital world can seem overwhelming. We are here to bridge that gap. We don't just provide services; we build strategic partnerships. Whether it's a small local shop in Nagapattinam looking to establish its first website or a large enterprise needing a complex ERP system, we provide the same level of dedication and technical precision.
              </p>
              <p>
                We are committed to transparency, excellence, and social responsibility. As a student-led organization, we also aim to create a fertile ground for tech talent in Nagapattinam, providing opportunities for students to work on real-world projects and gain industry-standard experience right here in their hometown.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technologies That Drive Us */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div className="text-center max-w-3xl mx-auto mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6">Technologies That Drive Us</h2>
            <p className="text-muted-foreground text-lg">
              To deliver on our promise of high-end software, we master the world's most versatile and powerful technology stacks. Our Nagapattinam-based development studio is proficient in:
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {techStack.map((tech, i) => (
              <motion.div key={tech.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <div className="relative rounded-[1.25rem] border-[0.75px] border-border p-2 h-full">
                  <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={2} />
                  <div className="relative flex flex-col items-start gap-4 overflow-hidden rounded-xl border-[0.75px] bg-background p-6 h-full">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <tech.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-xl text-foreground mb-2">{tech.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{tech.desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-accent/5">
        <div className="container-max max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-8">Why Choose InfyGrid Solutions?</h2>
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                Choosing a technology partner is one of the most critical decisions a business owner will make. When you choose InfyGrid Solutions Nagapattinam, you are choosing a partner who is as invested in your success as you are. Our local presence in Nagapattinam, Tamil Nadu means you have access to personalized support and a team that understands the local market dynamics.
              </p>
              <p>
                Our development process is built on Agile methodologies, ensuring that you are involved in every step of the journey. We pride ourselves on our ability to deliver "Global Quality with Local Accessibility." Every line of code we write and every pixel we design is aimed at solving a specific problem and adding measurable value to your business.
              </p>
              <p>
                From our humble beginnings as student innovators to our current status as a rising star in the Tamil Nadu startup ecosystem, InfyGrid Solutions has remained true to its core values: Innovation, Integrity, and Impact. Join us as we continue to push the boundaries of what's possible and help businesses in Nagapattinam and beyond reach their full potential.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding">
        <div className="container-max">
          <motion.div className="text-center max-w-2xl mx-auto mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">Our DNA</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold">Core Values That Drive Us</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Innovation", desc: "We constantly explore emerging technologies to bring cutting-edge solutions to our local and global clients." },
              { title: "Integrity", desc: "Transparency and honesty form the bedrock of every client relationship and line of code we write." },
              { title: "Impact", desc: "We measure our success by the measurable growth and digital empowerment we bring to the businesses we serve." }
            ].map((value, i) => (
              <motion.div key={value.title} className="glow-card p-8 rounded-2xl flex flex-col items-center text-center" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-2xl font-bold text-primary">{i + 1}</div>
                <h3 className="text-2xl font-heading font-bold mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="section-padding">
        <div className="container-max max-w-4xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-6">Our Commitment to Nagapattinam</h2>
            <p className="text-primary font-medium tracking-wider uppercase mb-8">Empowering Local Businesses</p>
            <blockquote className="text-xl sm:text-2xl font-heading italic text-foreground border-l-4 border-primary pl-6 text-left relative bg-card p-8 rounded-tr-2xl rounded-br-2xl shadow-sm">
              <span className="absolute left-6 top-4 text-6xl text-primary/10 leading-none">"</span>
              <span className="relative z-10">InfyGrid Solutions is more than a company; it is a movement to transform Nagapattinam into a digital hub. We believe in the talent of our youth and the resilience of our local businesses. Together, we are building the future of Tamil Nadu's digital economy.</span>
            </blockquote>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
