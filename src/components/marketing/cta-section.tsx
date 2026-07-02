import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center shadow-soft sm:px-16 sm:py-20">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1800&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative">
            <CalendarCheck className="mx-auto h-12 w-12 text-accent" />
            <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white text-balance sm:text-4xl">
              Ready to find your dream home?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80 text-balance">
              Request a free consultation and let our advisors craft a tailored
              plan for your next move — no pressure, no obligation.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="accent">
                <Link href="/contact">
                  Request a Consultation <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <Link href="/properties">Browse Properties</Link>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
