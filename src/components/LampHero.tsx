import React from "react";
import { motion } from "framer-motion";
import { LampContainer } from "@/components/ui/lamp";

interface LampHeroProps {
  title: string;
  highlight: string;
  description?: string;
  children?: React.ReactNode;
}

export function LampHero({ title, highlight, description, children }: LampHeroProps) {
  return (
    <LampContainer className="min-h-[50vh]">
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
        className="mt-8 pt-4 text-center text-4xl sm:text-5xl font-heading font-bold tracking-tight text-white md:text-7xl leading-[1.2]"
      >
        {title} <br className="mb-2" />
        <span className="text-cyan-400 block pb-2">
          {highlight}
        </span>
      </motion.h1>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-4 text-center text-slate-400 max-w-2xl mx-auto text-lg"
        >
          {description}
        </motion.p>
      )}
      {children && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 relative z-50 flex justify-center w-full max-w-sm mx-auto pointer-events-auto"
        >
          {children}
        </motion.div>
      )}
    </LampContainer>
  );
}
