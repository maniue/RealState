"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How do I schedule a property viewing?",
    a: "Open any property and click “Schedule a visit”, or contact the listing agent directly. We offer in-person and virtual tours seven days a week.",
  },
  {
    q: "Do you help with mortgage financing?",
    a: "Yes. We partner with trusted lenders and provide an in-app mortgage calculator. Our advisors can connect you with pre-approval specialists at no cost.",
  },
  {
    q: "What fees should buyers expect?",
    a: "In most residential transactions the seller covers the brokerage commission. We'll always walk you through closing costs transparently before you commit.",
  },
  {
    q: "Can I sell my current home with you?",
    a: "Absolutely. Reach out through the contact form and select “Selling a Property”. We'll prepare a free, data-driven valuation within 48 hours.",
  },
  {
    q: "Are the listings verified?",
    a: "Every listing on Estate is vetted by our team for accuracy on price, availability, and property details before it goes live.",
  },
];

export function Faq() {
  const [open, setOpen] = React.useState<number | null>(0);

  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-card">
      {faqs.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-medium">{item.q}</span>
              <Plus
                className={cn(
                  "h-5 w-5 shrink-0 text-accent transition-transform duration-300",
                  isOpen && "rotate-45",
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
