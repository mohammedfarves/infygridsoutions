"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const ThreeDMarquee = ({
  images,
  className,
}: {
  images: string[];
  className?: string;
}) => {

  const chunkSize = Math.ceil(images.length / 4);

  const chunks = Array.from({ length: 4 }, (_, colIndex) => {
    const start = colIndex * chunkSize;
    return images.slice(start, start + chunkSize);
  });

  return (
    <div
      className={cn(
        "mx-auto block overflow-hidden h-[500px] md:h-[800px] lg:h-[950px]",
        className
      )}
    >
      <div className="flex size-full items-center justify-center">

        <div
          style={{
            transform: "rotateX(45deg) rotateZ(-45deg)",
            transformStyle: "preserve-3d",
          }}
          className="relative mx-auto grid w-full grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 max-w-[350px] md:max-w-[1400px]"
        >

          {chunks.map((subarray, colIndex) => (
            <motion.div
              key={`col-${colIndex}`}
              animate={{
                y: colIndex % 2 === 0 ? [0, -100] : [-100, 0],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear",
              }}
              className="flex flex-col gap-3 md:gap-6"
            >
              {subarray.map((image, imageIndex) => (
                <motion.img
                  key={`img-${colIndex}-${imageIndex}`}
                  whileHover={{ scale: 1.1 }}
                  src={image}
                  alt="project"
                  className="w-full aspect-[4/3] object-cover rounded-lg shadow-lg"
                />
              ))}
            </motion.div>
          ))}

        </div>
      </div>
    </div>
  );
};