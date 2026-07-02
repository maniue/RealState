"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = React.useState(0);
  const [dir, setDir] = React.useState(1);

  const go = React.useCallback((next: number) => {
    setDir(next > 0 ? 1 : -1);
    setIndex((i) => (i + next + testimonials.length) % testimonials.length);
  }, []);

  React.useEffect(() => {
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [go]);

  const active = testimonials[index];

  return (
    <section
      id="testimonials"
      className="border-y border-border bg-secondary/40"
    >
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by buyers and sellers alike"
        />

        <div className="relative mt-12 overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={active.id}
              custom={dir}
              initial={{ opacity: 0, x: dir * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -60 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl border border-border bg-card p-8 text-center shadow-soft sm:p-12"
            >
              <Quote className="mx-auto h-10 w-10 text-accent/30" />
              <p className="mx-auto mt-6 max-w-2xl font-display text-xl font-medium leading-relaxed text-balance sm:text-2xl">
                “{active.quote}”
              </p>
              <div className="mt-6 flex items-center justify-center gap-1">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              <div className="mt-6 flex items-center justify-center gap-3">
                <Image
                  src={active.avatar}
                  alt={active.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div className="text-left">
                  <div className="font-semibold">{active.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {active.role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous"
            onClick={() => go(-1)}
          >
            <ChevronLeft />
          </Button>
          <div className="flex items-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => {
                  setDir(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === index ? "w-6 bg-accent" : "w-2 bg-border",
                )}
              />
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next"
            onClick={() => go(1)}
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
