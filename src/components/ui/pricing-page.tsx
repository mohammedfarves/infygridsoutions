import React from "react";

// --- Icon Components ---
const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const BuildingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
    <path d="M9 22v-4h6v4" />
    <path d="M8 6h.01" />
    <path d="M16 6h.01" />
    <path d="M12 6h.01" />
    <path d="M12 10h.01" />
    <path d="M12 14h.01" />
    <path d="M16 10h.01" />
    <path d="M16 14h.01" />
    <path d="M8 10h.01" />
    <path d="M8 14h.01" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

// --- PricingCard Component ---
interface PricingCardProps {
  planName: string;
  description: string;
  price: string;
  priceDescription: string;
  features: string[];
  icon: React.ReactNode;
  iconBgClass: string;
  isPopular: boolean;
  buttonText: string;
}

function PricingCard({
  planName,
  description,
  price,
  priceDescription,
  features,
  icon,
  iconBgClass,
  isPopular,
  buttonText,
}: PricingCardProps) {
  const cardStyle: React.CSSProperties = {
    width: "19rem",
    backgroundColor: "hsla(240, 15%, 9%, 1)",
    backgroundImage:
      "radial-gradient(at 88% 40%, hsla(240, 15%, 9%, 1) 0px, transparent 85%)," +
      " radial-gradient(at 49% 30%, hsla(240, 15%, 9%, 1) 0px, transparent 85%)," +
      " radial-gradient(at 14% 26%, hsla(240, 15%, 9%, 1) 0px, transparent 85%)," +
      " radial-gradient(at 0% 64%, hsla(263, 93%, 56%, 1) 0px, transparent 85%)," +
      " radial-gradient(at 41% 94%, hsla(284, 100%, 84%, 1) 0px, transparent 85%)," +
      " radial-gradient(at 100% 99%, hsla(306, 100%, 57%, 1) 0px, transparent 85%)",
    boxShadow: "0px -16px 24px 0px rgba(255, 255, 255, 0.25) inset",
  };

  const borderContainerStyle: React.CSSProperties = {
    overflow: "hidden",
    pointerEvents: "none",
    position: "absolute",
    zIndex: -10,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "calc(100% + 2px)",
    height: "calc(100% + 2px)",
    backgroundImage:
      "linear-gradient(0deg, hsl(0, 0%, 100%) -50%, hsl(0, 0%, 40%) 100%)",
    borderRadius: "1rem",
  };

  const rotatingBorderStyle: React.CSSProperties = {
    content: '""',
    pointerEvents: "none",
    position: "fixed",
    zIndex: 200,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%) rotate(0deg)",
    transformOrigin: "left",
    width: "200%",
    height: "10rem",
    backgroundImage:
      "linear-gradient(0deg, hsla(0, 0%, 100%, 0) 0%, hsl(277, 95%, 60%) 40%, hsl(277, 95%, 60%) 60%, hsla(0, 0%, 40%, 0) 100%)",
    animation: "rotate 8s linear infinite",
  };

  return (
    <div className="relative rounded-2xl p-px overflow-hidden" style={cardStyle}>
      <style>{`@keyframes rotate { to { transform: translate(-50%, -50%) rotate(360deg); } }`}</style>

      {isPopular && (
        <div className="absolute top-0 right-0 z-20">
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl">
            MOST POPULAR
          </span>
        </div>
      )}

      <div style={borderContainerStyle}>
        <div style={rotatingBorderStyle} />
      </div>

      <div className="relative z-10 flex flex-col h-full p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${iconBgClass} flex items-center justify-center text-white`}>
            {icon}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{planName}</h3>
            <p className="text-sm text-gray-400">{description}</p>
          </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-6" />

        {/* Price */}
        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-white">{price}</span>
            <span className="text-sm text-gray-400">{priceDescription}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">No credit card required</p>
        </div>

        {/* Features */}
        <div className="flex-1 space-y-3 mb-6">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                <CheckIcon />
              </div>
              <span className="text-sm text-gray-300">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Button */}
      <div className="p-6 pt-0 relative z-10">
        <button className="w-full py-3 px-6 rounded-xl bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors">
          {buttonText}
        </button>
      </div>
    </div>
  );
}

// --- Main PricingPage Component ---
export default function PricingPage() {
  const starterPlan = {
    planName: "Starter",
    description: "Perfect for beginners",
    price: "$0",
    priceDescription: "forever",
    icon: <SparklesIcon />,
    iconBgClass: "from-emerald-500/20 to-teal-500/20",
    features: [
      "Interactive lessons and quizzes",
      "Daily practice and streaks",
      "Community access",
      "Basic AI fundamentals",
    ],
    buttonText: "Get Started Free",
    isPopular: false,
  };

  const proPlan = {
    planName: "Pro",
    description: "For growing teams",
    price: "$29",
    priceDescription: "/ month",
    icon: <BriefcaseIcon />,
    iconBgClass: "from-blue-500/20 to-cyan-500/20",
    features: [
      "Everything in Starter",
      "Advanced AI models",
      "Project collaboration",
      "Priority support",
    ],
    buttonText: "Start Pro Trial",
    isPopular: true,
  };

  const enterprisePlan = {
    planName: "Enterprise",
    description: "For large organizations",
    price: "Custom",
    priceDescription: "pricing",
    icon: <BuildingIcon />,
    iconBgClass: "from-purple-500/20 to-indigo-500/20",
    features: [
      "Everything in Pro",
      "On-premise deployment",
      "Dedicated account manager",
      "Custom integrations",
    ],
    buttonText: "Contact Sales",
    isPopular: false,
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Find the plan that's right for you
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Start for free and scale up as you grow. No credit card required.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        <PricingCard {...starterPlan} />
        <PricingCard {...proPlan} />
        <PricingCard {...enterprisePlan} />
      </div>
    </div>
  );
}
