import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectSlide {
  image: string;
  title: string;
  description?: string;
}

interface ProjectCarouselProps {
  slides: ProjectSlide[];
  autoScrollInterval?: number;
  className?: string;
}

export function ProjectCarousel({
  slides,
  autoScrollInterval = 4000,
  className,
}: ProjectCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, autoScrollInterval);
    return () => clearInterval(timer);
  }, [isPaused, next, autoScrollInterval]);

  return (
    <div
      className={cn("relative w-full overflow-hidden rounded-2xl", className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative aspect-[16/9] w-full bg-secondary">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={slides[current].image}
              alt={slides[current].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground">
                {slides[current].title}
              </h3>
              {slides[current].description && (
                <p className="text-sm text-muted-foreground mt-1">
                  {slides[current].description}
                </p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/70 backdrop-blur-sm border border-border rounded-full p-2 hover:bg-background transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5 text-foreground" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/70 backdrop-blur-sm border border-border rounded-full p-2 hover:bg-background transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5 text-foreground" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={cn(
              "w-2 h-2 rounded-full transition-all cursor-pointer",
              i === current
                ? "bg-primary w-6"
                : "bg-muted-foreground/40 hover:bg-muted-foreground/70"
            )}
          />
        ))}
      </div>
    </div>
  );
}
