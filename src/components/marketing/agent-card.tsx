import Image from "next/image";
import { AtSign, Bird, Globe, Mail, Phone, Star } from "lucide-react";
import type { Agent } from "@/lib/types";

const socialIcon = { twitter: Bird, linkedin: Globe, instagram: AtSign };

export function AgentCard({ agent }: { agent: Agent }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
      <div className="relative h-64 overflow-hidden">
        <Image
          src={agent.photo}
          alt={agent.name}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
          <Star className="h-3.5 w-3.5 fill-accent text-accent" />
          {agent.rating}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold">{agent.name}</h3>
        <p className="text-sm text-accent">{agent.position}</p>
        <div className="mt-4 space-y-1.5 text-sm text-muted-foreground">
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4" /> {agent.email}
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4" /> {agent.phone}
          </p>
        </div>
        <div className="mt-4 flex items-center gap-2">
          {Object.entries(agent.social).map(([key]) => {
            const Icon = socialIcon[key as keyof typeof socialIcon] ?? Mail;
            return (
              <a
                key={key}
                href="#"
                aria-label={key}
                className="grid h-8 w-8 place-items-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
