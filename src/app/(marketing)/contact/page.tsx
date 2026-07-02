import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/marketing/contact-form";
import { Faq } from "@/components/marketing/faq";
import { PropertyMap } from "@/components/marketing/property-map";
import { SectionHeading } from "@/components/marketing/section-heading";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the Estate team. Office information, business hours, and frequently asked questions.",
};

const hours = [
  { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
  { day: "Saturday", time: "10:00 AM – 5:00 PM" },
  { day: "Sunday", time: "By appointment" },
];

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">
            Contact
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s find your next home
          </h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Have a question or ready to start your search? Reach out and a member
            of our team will get back to you within 24 hours.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Card>
            <CardHeader>
              <CardTitle className="font-display text-xl">
                Send us a message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-display text-lg">
                  Office information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  {SITE.address}
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-accent" />
                  {SITE.phone}
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-accent" />
                  {SITE.email}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-display text-lg">
                  <Clock className="h-5 w-5 text-accent" /> Business hours
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 text-sm">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex items-center justify-between border-b border-border pb-2.5 last:border-0 last:pb-0"
                  >
                    <span className="text-muted-foreground">{h.day}</span>
                    <span className="font-medium">{h.time}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-8">
          <PropertyMap
            lat={37.7897}
            lng={-122.3972}
            label={`${SITE.name} HQ — ${SITE.address}`}
          />
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Everything you need to know before getting started. Can't find an answer? Send us a message above."
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <Faq />
          </div>
        </div>
      </div>
    </div>
  );
}
