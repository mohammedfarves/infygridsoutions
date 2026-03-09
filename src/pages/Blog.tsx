import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight, Clock } from "lucide-react";
import { BackgroundPaths } from "@/components/ui/background-paths";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const posts = [
  {
    slug: "website-cost-tamil-nadu",
    title: "Website Cost in Tamil Nadu",
    excerpt: "A comprehensive guide to understanding website development costs in Tamil Nadu. From basic sites to complex e-commerce platforms.",
    date: "March 5, 2026",
    readTime: "8 min read",
    category: "Business",
  },
  {
    slug: "why-small-businesses-need-websites",
    title: "Why Small Businesses Need Websites",
    excerpt: "In the digital age, having a website is no longer optional. Discover why every small business needs a professional online presence.",
    date: "February 28, 2026",
    readTime: "6 min read",
    category: "Marketing",
  },
  {
    slug: "benefits-custom-software",
    title: "Benefits of Custom Software",
    excerpt: "Off-the-shelf solutions can't always meet unique business needs. Learn how custom software can transform your operations.",
    date: "February 20, 2026",
    readTime: "7 min read",
    category: "Technology",
  },
];

export default function Blog() {
  return (
    <div>
      <BackgroundPaths title="Our Blog" buttonText="Read Articles" buttonLink="/blog" />

      <section className="section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <motion.div key={post.slug} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <Link to={`/blog/${post.slug}`} className="glow-card block overflow-hidden group h-full">
                  <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center">
                    <span className="font-heading font-bold text-xl text-primary/40">{post.category}</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                    </div>
                    <span className="inline-block text-xs font-medium text-primary bg-primary/10 rounded-full px-3 py-1 mb-3">{post.category}</span>
                    <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{post.excerpt}</p>
                    <span className="inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
