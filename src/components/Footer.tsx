import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin, Globe } from "lucide-react";
import logo from "@/assets/logo.png";
import msme from "@/assets/msme.png";
import lions from "@/assets/lions.png";
import phonepe from "@/assets/phonepe.png";
import startuptn from "@/assets/startuptn.png";
import { TextHoverEffect, FooterBackgroundGradient } from "@/components/ui/hover-footer";

const footerLinks = [
  {
    title: "About Us",
    links: [
      { label: "Company History", href: "/about" },
      { label: "Our Team", href: "/about" },
      { label: "Careers", href: "/contact" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Helpful Links",
    links: [
      { label: "FAQs", href: "/pricing" },
      { label: "Support", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
];

const contactInfo = [
  {
    icon: <Mail size={18} className="text-primary" />,
    text: "support@infygrid.in",
    href: "mailto:support@infygrid.in",
  },
  {
    icon: <Phone size={18} className="text-primary" />,
    text: "+91 8825445211",
    href: "tel:+918825445211",
  },
  {
    icon: <MapPin size={18} className="text-primary" />,
    text: "Tamil Nadu, India",
  },
];

const socialLinks = [
  { icon: <Facebook size={18} />, label: "Facebook", href: "#" },
  { icon: <Instagram size={18} />, label: "Instagram", href: "#" },
  { icon: <Twitter size={18} />, label: "Twitter", href: "#" },
  { icon: <Linkedin size={18} />, label: "LinkedIn", href: "#" },
  { icon: <Globe size={18} />, label: "Website", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border bg-card overflow-hidden">
      <FooterBackgroundGradient />

      <div className="container-max relative z-10 px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand section */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2">
              <img src={logo} alt="InfyGrid" className="w-9 h-9 object-contain" />
              <span className="font-heading font-bold text-xl text-foreground">InfyGrid</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              InfyGrid provides cutting-edge solutions in web development, mobile apps, software, and AI-powered systems.
            </p>
          </div>

          {/* Footer link sections */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-heading font-semibold text-foreground mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact section */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-center gap-2.5">
                  {item.icon}
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      {item.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Footer bottom */}
        <div className="flex flex-col xl:flex-row items-center justify-between gap-8 xl:gap-4">
          {/* Social icons */}
          <div className="flex items-center gap-3 order-2 xl:order-1">
            {socialLinks.map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex items-center justify-center w-9 h-9 rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
              >
                {icon}
              </a>
            ))}
          </div>

          {/* Partner logos */}
          <div className="flex items-center flex-wrap justify-center gap-6 xl:gap-8 order-1 xl:order-2">
            <img src={msme} alt="MSME" className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity dark:invert dark:brightness-200" />
            <img src={lions} alt="Lions International" className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity dark:invert dark:brightness-200" />
            <img src={phonepe} alt="PhonePe" className="h-6 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity dark:invert dark:brightness-200" />
            <img src={startuptn} alt="StartupTN" className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity dark:invert dark:brightness-200" />
          </div>

          {/* Copyright */}
          <p className="text-sm text-muted-foreground order-3 text-center xl:text-left">
            © {new Date().getFullYear()} InfyGrid. All rights reserved.
          </p>
        </div>
      </div>

      {/* Text hover effect */}
      <div className="flex items-center justify-center h-16 sm:h-32 relative z-10">
        <TextHoverEffect text="INFYGRID" className="h-16 sm:hidden" />
        <TextHoverEffect text="INFYGRID SOLUTIONS" className="hidden sm:block h-32" />
      </div>
    </footer>
  );
}
