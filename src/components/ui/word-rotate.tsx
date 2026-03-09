"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface WordRotateProps {
    words: string[];
    duration?: number;
    className?: string;
}

export function WordRotate({
    words,
    duration = 2500,
    className,
}: WordRotateProps) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % words.length);
        }, duration);

        return () => clearInterval(interval);
    }, [words, duration]);

    return (
        <div className="relative inline-grid items-center justify-center [perspective:1000px]">
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={words[index]}
                    className={cn("col-start-1 row-start-1 whitespace-nowrap overflow-hidden py-1 mb-[4px]", className)}
                    initial={{ opacity: 0, rotateX: -90, y: 20 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    exit={{ opacity: 0, rotateX: 90, y: -20 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformStyle: "preserve-3d" }}
                >
                    {words[index]}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
