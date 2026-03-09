import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const legalContent: Record<string, { title: string; highlight: string; content: string[] }> = {
  "/privacy-policy": {
    title: "Privacy",
    highlight: "Policy",
    content: [
      "Last updated: March 8, 2026",
      "InfyGrid (\"we\", \"our\", or \"us\") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website infygrid.in.",
      "Information We Collect: We collect personal information you voluntarily provide, including name, email address, phone number, and project details when you contact us or fill out forms on our website.",
      "How We Use Your Information: We use the information to respond to your inquiries, provide our services, send relevant communications, and improve our website experience.",
      "Data Security: We implement industry-standard security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.",
      "Third-Party Services: We may use third-party analytics tools (like Google Analytics) to understand website usage patterns. These services may collect anonymized data about your visits.",
      "Your Rights: You have the right to access, correct, or delete your personal information. Contact us at support@infygrid.in for any data-related requests.",
      "Changes to This Policy: We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.",
      "Contact Us: If you have questions about this Privacy Policy, please contact us at support@infygrid.in or call +91 8825445211.",
    ],
  },
  "/terms-and-conditions": {
    title: "Terms &",
    highlight: "Conditions",
    content: [
      "Last updated: March 8, 2026",
      "Welcome to InfyGrid. These Terms and Conditions govern your use of our website and services. By accessing our website, you agree to these terms.",
      "Services: InfyGrid provides web development, mobile app development, software development, UI/UX design, SEO optimization, and digital marketing services as described on our website.",
      "Intellectual Property: All content on our website, including text, graphics, logos, and code, is the property of InfyGrid and protected by intellectual property laws.",
      "Project Agreements: Specific project terms, including deliverables, timelines, and payment schedules, will be outlined in individual project agreements or proposals.",
      "Payment Terms: Payment terms are specified in individual project proposals. Late payments may incur additional charges as outlined in the project agreement.",
      "Limitation of Liability: InfyGrid shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services.",
      "Termination: Either party may terminate a project engagement with written notice as outlined in the specific project agreement.",
      "Governing Law: These terms shall be governed by and construed in accordance with the laws of India.",
      "Contact: For questions about these terms, contact us at support@infygrid.in.",
    ],
  },
  "/cookie-policy": {
    title: "Cookie",
    highlight: "Policy",
    content: [
      "Last updated: March 8, 2026",
      "This Cookie Policy explains how InfyGrid uses cookies and similar technologies on our website infygrid.in.",
      "What Are Cookies: Cookies are small text files stored on your device when you visit a website. They help the website remember your preferences and improve your experience.",
      "How We Use Cookies: We use cookies for website analytics (understanding how visitors use our site), remembering your preferences, and ensuring website security and performance.",
      "Types of Cookies We Use: Essential cookies (required for basic website functionality), Analytics cookies (help us understand website usage), and Preference cookies (remember your settings).",
      "Third-Party Cookies: We may use third-party services like Google Analytics that set their own cookies. These services have their own privacy and cookie policies.",
      "Managing Cookies: You can control cookies through your browser settings. Most browsers allow you to block or delete cookies. Note that disabling cookies may affect website functionality.",
      "Changes to This Policy: We may update this cookie policy periodically. Changes will be posted on this page with an updated revision date.",
      "Contact: If you have questions about our cookie practices, please contact us at support@infygrid.in.",
    ],
  },
};

export default function LegalPage() {
  const location = useLocation();
  const page = legalContent[location.pathname];

  if (!page) {
    return (
      <div className="section-padding container-max text-center">
        <h1 className="text-3xl font-heading font-bold">Page Not Found</h1>
      </div>
    );
  }

  return (
    <div>
      <BackgroundPaths title={`${page.title} ${page.highlight}`} buttonText="Back to Home" buttonLink="/" />

      <section className="section-padding">
        <div className="container-max max-w-3xl">
          <motion.div className="space-y-6" initial="hidden" animate="visible" variants={fadeUp}>
            {page.content.map((p, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed">{p}</p>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
