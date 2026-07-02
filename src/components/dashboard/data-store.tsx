"use client";

import * as React from "react";
import {
  agents as seedAgents,
  inquiries as seedInquiries,
  properties as seedProperties,
} from "@/lib/mock-data";
import type { Agent, Inquiry, Property } from "@/lib/types";

interface DataStore {
  properties: Property[];
  agents: Agent[];
  inquiries: Inquiry[];
  // properties
  addProperty: (p: Omit<Property, "id" | "createdAt" | "views">) => Property;
  updateProperty: (id: string, patch: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  deleteProperties: (ids: string[]) => void;
  duplicateProperty: (id: string) => void;
  togglePublish: (id: string) => void;
  // agents
  addAgent: (a: Omit<Agent, "id">) => void;
  updateAgent: (id: string, patch: Partial<Agent>) => void;
  deleteAgent: (id: string) => void;
  // inquiries
  updateInquiry: (id: string, patch: Partial<Inquiry>) => void;
  addInquiryNote: (id: string, note: string) => void;
  deleteInquiry: (id: string) => void;
  reset: () => void;
}

const DataContext = React.createContext<DataStore | null>(null);
const STORAGE_KEY = "estate-data-v1";

function uid(prefix: string) {
  return `${prefix}${Math.random().toString(36).slice(2, 8)}`;
}

export function DataStoreProvider({ children }: { children: React.ReactNode }) {
  const [properties, setProperties] = React.useState<Property[]>(seedProperties);
  const [agents, setAgents] = React.useState<Agent[]>(seedAgents);
  const [inquiries, setInquiries] = React.useState<Inquiry[]>(seedInquiries);
  const [hydrated, setHydrated] = React.useState(false);

  // Load from localStorage once on mount
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.properties) setProperties(parsed.properties);
        if (parsed.agents) setAgents(parsed.agents);
        if (parsed.inquiries) setInquiries(parsed.inquiries);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  // Persist
  React.useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ properties, agents, inquiries }),
    );
  }, [properties, agents, inquiries, hydrated]);

  const value: DataStore = React.useMemo(
    () => ({
      properties,
      agents,
      inquiries,
      addProperty: (p) => {
        const created: Property = {
          ...p,
          id: uid("p"),
          views: 0,
          createdAt: new Date().toISOString().slice(0, 10),
        };
        setProperties((prev) => [created, ...prev]);
        return created;
      },
      updateProperty: (id, patch) =>
        setProperties((prev) =>
          prev.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        ),
      deleteProperty: (id) =>
        setProperties((prev) => prev.filter((p) => p.id !== id)),
      deleteProperties: (ids) =>
        setProperties((prev) => prev.filter((p) => !ids.includes(p.id))),
      duplicateProperty: (id) =>
        setProperties((prev) => {
          const original = prev.find((p) => p.id === id);
          if (!original) return prev;
          const copy: Property = {
            ...original,
            id: uid("p"),
            title: `${original.title} (Copy)`,
            featured: false,
            published: false,
            status: "Draft",
            views: 0,
            createdAt: new Date().toISOString().slice(0, 10),
          };
          return [copy, ...prev];
        }),
      togglePublish: (id) =>
        setProperties((prev) =>
          prev.map((p) =>
            p.id === id
              ? {
                  ...p,
                  published: !p.published,
                  status: !p.published ? "For Sale" : "Draft",
                }
              : p,
          ),
        ),
      addAgent: (a) => setAgents((prev) => [{ ...a, id: uid("a") }, ...prev]),
      updateAgent: (id, patch) =>
        setAgents((prev) =>
          prev.map((a) => (a.id === id ? { ...a, ...patch } : a)),
        ),
      deleteAgent: (id) => setAgents((prev) => prev.filter((a) => a.id !== id)),
      updateInquiry: (id, patch) =>
        setInquiries((prev) =>
          prev.map((i) => (i.id === id ? { ...i, ...patch } : i)),
        ),
      addInquiryNote: (id, note) =>
        setInquiries((prev) =>
          prev.map((i) =>
            i.id === id ? { ...i, notes: [...i.notes, note] } : i,
          ),
        ),
      deleteInquiry: (id) =>
        setInquiries((prev) => prev.filter((i) => i.id !== id)),
      reset: () => {
        setProperties(seedProperties);
        setAgents(seedAgents);
        setInquiries(seedInquiries);
      },
    }),
    [properties, agents, inquiries],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = React.useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataStoreProvider");
  return ctx;
}
