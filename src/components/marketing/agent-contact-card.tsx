"use client";

import * as React from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CalendarCheck, Loader2, Mail, Phone, Send, Star } from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Agent, Property } from "@/lib/types";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  message: z.string().min(10, "Please add a short message"),
});
type FormValues = z.infer<typeof schema>;

export function AgentContactCard({
  agent,
  property,
}: {
  agent?: Agent;
  property: Property;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      message: `I'm interested in "${property.title}". Please get in touch.`,
    },
  });

  async function onSubmit(values: FormValues) {
    await new Promise((r) => setTimeout(r, 900));
    toast.success("Message sent!", {
      description: `${agent?.name ?? "An agent"} will contact you shortly, ${values.name}.`,
    });
    reset();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-display text-lg">Contact the agent</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {agent && (
          <div className="flex items-center gap-3 rounded-xl bg-secondary/60 p-3">
            <Image
              src={agent.photo}
              alt={agent.name}
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover"
            />
            <div className="min-w-0">
              <p className="font-semibold">{agent.name}</p>
              <p className="text-sm text-accent">{agent.position}</p>
              <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                {agent.rating} · {agent.sales} sales
              </div>
            </div>
          </div>
        )}

        {agent && (
          <div className="grid grid-cols-2 gap-2">
            <Button asChild variant="outline" size="sm">
              <a href={`tel:${agent.phone}`}>
                <Phone /> Call
              </a>
            </Button>
            <Button asChild variant="outline" size="sm">
              <a href={`mailto:${agent.email}`}>
                <Mail /> Email
              </a>
            </Button>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" placeholder="Jane Doe" {...register("name")} />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" placeholder="you@email.com" {...register("email")} />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" placeholder="+1 …" {...register("phone")} />
              {errors.phone && (
                <p className="text-xs text-destructive">{errors.phone.message}</p>
              )}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" rows={3} {...register("message")} />
            {errors.message && (
              <p className="text-xs text-destructive">{errors.message.message}</p>
            )}
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="animate-spin" /> : <Send />}
            Send message
          </Button>
        </form>

        <ScheduleVisitDialog property={property} agent={agent} />
      </CardContent>
    </Card>
  );
}

function ScheduleVisitDialog({
  property,
  agent,
}: {
  property: Property;
  agent?: Agent;
}) {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState("");
  const [time, setTime] = React.useState("10:00");
  const [submitting, setSubmitting] = React.useState(false);

  async function submit() {
    if (!date) {
      toast.error("Please pick a date");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setOpen(false);
    toast.success("Visit scheduled!", {
      description: `${property.title} on ${date} at ${time} with ${agent?.name ?? "our team"}.`,
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="accent" className="w-full">
          <CalendarCheck /> Schedule a visit
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Schedule a visit</DialogTitle>
          <DialogDescription>
            Book a private tour of {property.title}.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="visit-date">Date</Label>
            <Input
              id="visit-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="visit-time">Time</Label>
            <Input
              id="visit-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </div>
        <Button onClick={submit} disabled={submitting}>
          {submitting ? <Loader2 className="animate-spin" /> : <CalendarCheck />}
          Confirm visit
        </Button>
      </DialogContent>
    </Dialog>
  );
}
