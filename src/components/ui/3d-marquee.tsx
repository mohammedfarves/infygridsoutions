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
    <div className={cn("mx-auto block h-[600px] overflow-hidden", className)}>
      <div className="flex size-full items-center justify-center">
        <div
          style={{
            transform: "rotateX(45deg) rotateZ(-45deg)",
            transformStyle: "preserve-3d",
          }}
          className="relative mx-auto grid h-full w-full max-w-7xl grid-cols-4 gap-4"
        >
          <GridLineHorizontal className="top-0" offset="80px" />
          <GridLineHorizontal className="bottom-0 top-auto" offset="80px" />
          <GridLineVertical className="left-0" offset="80px" />
          <GridLineVertical className="left-auto right-0" offset="80px" />

          {chunks.map((subarray, colIndex) => (
            <motion.div
              animate={{ y: colIndex % 2 === 0 ? [0, -100] : [-100, 0] }}
              transition={{
                duration: 10,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear",
              }}
              key={`col-${colIndex}`}
              className="flex flex-col gap-4"
            >
              {subarray.map((image, imageIndex) => (
                <div className="relative" key={`img-${colIndex}-${imageIndex}`}>
                  <motion.img
                    whileHover={{ scale: 1.1, z: 10 }}
                    src={image}
                    alt={`marquee-${colIndex}-${imageIndex}`}
                    className="aspect-square w-full rounded-lg object-cover ring-1 ring-border/50 shadow-lg"
                  />
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const GridLineHorizontal = ({
  className,
  offset,
}: {
  className?: string;
  offset?: string;
}) => {
  return (
    <div
      style={{
        top: offset || undefined,
        bottom: offset || undefined,
        gridColumn: "1 / -1",
      }}
      className={cn(
        "absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent",
        className
      )}
    />
  );
};

const GridLineVertical = ({
  className,
  offset,
}: {
  className?: string;
  offset?: string;
}) => {
  return (
    <div
      style={{
        top: offset || undefined,
        bottom: offset || undefined,
        gridRow: "1 / -1",
      }}
      className={cn(
        "absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent",
        className
      )}
    />
  );
};
