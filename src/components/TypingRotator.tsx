import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DEFAULT_PHRASES = [
  "Smart Digital Solutions",
  "AI Powered Systems",
  "Modern Web Applications",
  "Next-Gen Mobile Apps",
  "Scalable Cloud Platforms",
  "Custom Software Solutions",
];

type Phase = "typing" | "pause" | "deleting" | "wait";

export function TypingRotator({
  words = DEFAULT_PHRASES,
  className = "gradient-text"
}: {
  words?: string[];
  className?: string;
}) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");

  const currentPhrase = words[phraseIndex];

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    switch (phase) {
      case "typing":
        if (displayText.length < currentPhrase.length) {
          timeout = setTimeout(() => {
            setDisplayText(currentPhrase.slice(0, displayText.length + 1));
          }, 60);
        } else {
          timeout = setTimeout(() => setPhase("pause"), 1800);
        }
        break;

      case "pause":
        timeout = setTimeout(() => setPhase("deleting"), 200);
        break;

      case "deleting":
        if (displayText.length > 0) {
          timeout = setTimeout(() => {
            setDisplayText(displayText.slice(0, -1));
          }, 30);
        } else {
          timeout = setTimeout(() => setPhase("wait"), 300);
        }
        break;

      case "wait":
        setPhraseIndex((prev) => (prev + 1) % words.length);
        setPhase("typing");
        break;
    }

    return () => clearTimeout(timeout);
  }, [displayText, phase, currentPhrase]);

  return (
    <span className={className}>
      {displayText}
      <motion.span
        className="inline-block w-[3px] h-[0.85em] bg-primary ml-0.5 align-middle rounded-full"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
      />
    </span>
  );
}
