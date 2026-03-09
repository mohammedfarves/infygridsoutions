"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface Testimonial {
  avatar: string;
  name: string;
  role: string;
  review: string;
  companyLogo?: string;
}

interface TestimonialCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  testimonials: Testimonial[];
  title?: string;
  description?: string;
  autoSlideInterval?: number;
}

export const TestimonialCarousel = React.forwardRef<
  HTMLDivElement,
  TestimonialCarouselProps
>(({ className, testimonials, title, description, autoSlideInterval = 5000, ...props }, ref) => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  // Auto-slide
  React.useEffect(() => {
    if (!api) return;
    const interval = setInterval(() => {
      api.scrollNext();
    }, autoSlideInterval);
    return () => clearInterval(interval);
  }, [api, autoSlideInterval]);

  return (
    <div ref={ref} className={cn("w-full py-12 sm:py-24", className)} {...props}>
      {(title || description) && (
        <div className="text-center mb-12 px-4">
          {title && (
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-foreground">
              {title}
            </h2>
          )}
          {description && (
            <p className="text-muted-foreground max-w-xl mx-auto">{description}</p>
          )}
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 relative">
        {/* Left Arrow */}
        <button
          onClick={() => api?.scrollPrev()}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-border bg-card/80 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => api?.scrollNext()}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full border border-border bg-card/80 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors"
          aria-label="Next testimonial"
        >
          <ChevronRight size={20} />
        </button>

        <Carousel setApi={setApi} opts={{ loop: true }} className="w-full">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="flex flex-col items-center text-center px-10 sm:px-16 py-8">
                  <div className="mb-8">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                    />
                  </div>

                  <blockquote className="text-lg sm:text-2xl font-heading font-medium text-foreground leading-relaxed mb-8 max-w-2xl">
                    "{testimonial.review}"
                  </blockquote>

                  <div className="font-heading font-semibold text-foreground">
                    {testimonial.name}
                  </div>

                  <div className="text-sm text-muted-foreground mt-1">
                    {testimonial.role}
                  </div>

                  {testimonial.companyLogo && (
                    <div className="mt-4">
                      <img
                        src={testimonial.companyLogo}
                        alt="Company"
                        className="h-8 w-auto object-contain opacity-60"
                      />
                    </div>
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="flex justify-center mt-6">
          <div className="flex items-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  current === index
                    ? "w-8 bg-primary"
                    : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                )}
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

TestimonialCarousel.displayName = "TestimonialCarousel";
