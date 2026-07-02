import { AgentCard } from "@/components/marketing/agent-card";
import { SectionHeading } from "@/components/marketing/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { agents } from "@/lib/mock-data";

export function AgentsSection() {
  return (
    <section id="agents" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Meet Our Agents"
        title="The people behind every great move"
        description="A team of seasoned advisors dedicated to finding the right home for you — and getting you the best deal."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {agents.map((agent, i) => (
          <Reveal key={agent.id} delay={i}>
            <AgentCard agent={agent} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
