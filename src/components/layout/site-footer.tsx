import Link from "next/link";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import { NewsletterForm } from "@/components/marketing/newsletter-form";
import { Separator } from "@/components/ui/separator";
import { SITE, footerNav } from "@/lib/constants";

const socials = ["Twitter", "Instagram", "LinkedIn", "Facebook"];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_2fr]">
          <div className="space-y-5">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Building2 className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight">
                {SITE.name}
              </span>
            </Link>
            <p className="max-w-sm text-sm text-muted-foreground">
              Premium properties, trusted agents, and a seamless buying
              experience. Find your dream home with {SITE.name}.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-accent" /> {SITE.address}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-accent" /> {SITE.phone}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-accent" /> {SITE.email}
              </li>
            </ul>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {Object.entries(footerNav).map(([title, links]) => (
              <div key={title}>
                <h4 className="mb-4 text-sm font-semibold">{title}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div>
              <h4 className="font-display text-lg font-semibold">
                Join our newsletter
              </h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Get new listings and market insights delivered weekly.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {socials.map((s) => (
              <Link
                key={s}
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {s}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
