import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, Share2 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const blogData: Record<string, {
  title: string; date: string; readTime: string; category: string;
  content: string[]; relatedSlugs: string[];
}> = {
  "website-cost-tamil-nadu": {
    title: "Website Cost in Tamil Nadu",
    date: "March 5, 2026",
    readTime: "8 min read",
    category: "Business",
    content: [
      "Understanding website development costs in Tamil Nadu requires considering multiple factors. From basic informational sites to complex e-commerce platforms, prices can vary significantly based on your requirements.",
      "A basic business website typically costs between ₹15,000 to ₹50,000, covering design, development, and initial hosting. This includes responsive design, basic SEO, and up to 5-10 pages.",
      "E-commerce websites are more complex, ranging from ₹50,000 to ₹2,00,000+. These include product catalogs, payment gateway integration, inventory management, and order tracking systems.",
      "Custom web applications and SaaS platforms can range from ₹2,00,000 to ₹10,00,000+, depending on features like user authentication, real-time data processing, API integrations, and scalability requirements.",
      "When choosing a development partner, consider their portfolio, technology expertise, post-launch support, and communication style. The cheapest option isn't always the best — quality code and good design pay dividends in the long run.",
      "At InfyGrid, we offer transparent pricing with detailed project proposals. Every project includes responsive design, SEO optimization, and 3 months of free support after launch.",
    ],
    relatedSlugs: ["why-small-businesses-need-websites", "benefits-custom-software"],
  },
  "why-small-businesses-need-websites": {
    title: "Why Small Businesses Need Websites",
    date: "February 28, 2026",
    readTime: "6 min read",
    category: "Marketing",
    content: [
      "In today's digital-first world, having a website isn't a luxury — it's a necessity. For small businesses, a professional online presence can be the difference between thriving and surviving.",
      "97% of consumers search online for local businesses. Without a website, you're invisible to most potential customers. Even a simple site with your services, location, and contact info can drive significant new business.",
      "A website builds credibility. Consumers expect legitimate businesses to have an online presence. A well-designed site signals professionalism and builds trust before a customer even walks through your door.",
      "Your website works 24/7. Unlike a physical store, your website never closes. Customers can learn about your services, read reviews, and even make purchases at any time of day.",
      "Digital marketing becomes possible. With a website, you can leverage SEO, social media marketing, Google Ads, and email marketing to reach your target audience cost-effectively.",
      "The investment pays for itself. A ₹25,000 website that brings in even 2-3 new customers per month can generate returns that far exceed the initial cost. It's one of the best investments a small business can make.",
    ],
    relatedSlugs: ["website-cost-tamil-nadu", "benefits-custom-software"],
  },
  "benefits-custom-software": {
    title: "Benefits of Custom Software",
    date: "February 20, 2026",
    readTime: "7 min read",
    category: "Technology",
    content: [
      "Off-the-shelf software solutions are convenient, but they come with limitations. Custom software is designed specifically for your business processes, offering advantages that generic tools simply can't match.",
      "Perfect fit for your workflows. Custom software is built around how your team actually works, not the other way around. This eliminates the friction of adapting your processes to fit rigid software constraints.",
      "Scalability on your terms. As your business grows, custom software grows with you. You're not limited by licensing tiers or feature restrictions imposed by third-party vendors.",
      "Competitive advantage. Custom solutions can automate unique processes that give you an edge over competitors still using manual methods or generic tools.",
      "Long-term cost savings. While the initial investment is higher, custom software eliminates recurring subscription fees for multiple SaaS tools and reduces manual labor costs over time.",
      "Data ownership and security. With custom software, your data stays under your control. You're not dependent on third-party vendors' security practices or data policies.",
    ],
    relatedSlugs: ["website-cost-tamil-nadu", "why-small-businesses-need-websites"],
  },
};

const allPosts = [
  { slug: "website-cost-tamil-nadu", title: "Website Cost in Tamil Nadu" },
  { slug: "why-small-businesses-need-websites", title: "Why Small Businesses Need Websites" },
  { slug: "benefits-custom-software", title: "Benefits of Custom Software" },
];

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogData[slug] : null;

  if (!post) {
    return (
      <div className="section-padding container-max text-center">
        <h1 className="text-3xl font-heading font-bold mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-primary hover:underline">← Back to Blog</Link>
      </div>
    );
  }

  const related = post.relatedSlugs.map((s) => allPosts.find((p) => p.slug === s)!).filter(Boolean);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  return (
    <div>
      <section className="section-padding">
        <div className="container-max max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <span className="inline-block text-xs font-medium text-primary bg-primary/10 rounded-full px-3 py-1 mb-4">{post.category}</span>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold mb-4">{post.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {post.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {post.readTime}</span>
            </div>
          </motion.div>

          {/* Featured Image */}
          <motion.div className="w-full h-64 sm:h-80 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 mb-10 flex items-center justify-center" initial="hidden" animate="visible" variants={fadeUp} custom={1}>
            <span className="font-heading font-bold text-3xl text-primary/30">{post.category}</span>
          </motion.div>

          {/* Content */}
          <motion.article className="space-y-6" initial="hidden" animate="visible" variants={fadeUp} custom={2}>
            {post.content.map((p, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed">{p}</p>
            ))}
          </motion.article>

          {/* Share */}
          <div className="mt-10 pt-8 border-t border-border flex items-center gap-4">
            <span className="text-sm font-medium text-foreground flex items-center gap-2">
              <Share2 className="w-4 h-4" /> Share this article:
            </span>
            <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${post.title}`} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">Twitter</a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">LinkedIn</a>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="text-xl font-heading font-bold mb-6">Related Articles</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((r) => (
                  <Link key={r.slug} to={`/blog/${r.slug}`} className="glow-card p-5 group">
                    <h4 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors">{r.title}</h4>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
