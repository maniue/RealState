import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AgentCard } from "@/components/marketing/agent-card";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { agents } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Our Agents",
  description:
    "Meet the team of seasoned advisors dedicated to finding the right home for you.",
};

export default function AgentsPage() {
  return (
    <div>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Our Team
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Meet our agents
          </h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            A team of seasoned advisors dedicated to finding the right home for
            you — and getting you the best deal.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent, i) => (
            <Reveal key={agent.id} delay={i}>
              <AgentCard agent={agent} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl border border-border bg-card p-8 text-center shadow-soft sm:flex-row sm:text-left">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              Ready to work with one of our advisors?
            </h2>
            <p className="mt-1 text-muted-foreground">
              Request a free consultation and we&apos;ll match you with the right
              agent.
            </p>
          </div>
          <Button asChild size="lg" variant="accent" className="shrink-0">
            <Link href="/contact">
              Request a Consultation <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
