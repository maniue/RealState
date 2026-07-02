import {
  BadgeCheck,
  HeartHandshake,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Reveal } from "@/components/motion/reveal";

const features = [
  {
    icon: BadgeCheck,
    title: "Trusted Agents",
    description:
      "Work with award-winning advisors who know every neighborhood inside out.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Listings",
    description:
      "Every property is vetted and verified, so what you see is exactly what you get.",
  },
  {
    icon: Zap,
    title: "Fast Purchase Process",
    description:
      "Streamlined offers, paperwork, and closing — designed to save you weeks.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Support",
    description:
      "A dedicated concierge guides you from first tour to keys in hand.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why" className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A better way to buy your next home"
          description="We combine human expertise with modern technology to make buying effortless, transparent, and even enjoyable."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i}>
              <div className="group h-full rounded-2xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {f.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
