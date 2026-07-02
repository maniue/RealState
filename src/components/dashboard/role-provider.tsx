"use client";

import * as React from "react";
import type { UserRole } from "@/lib/types";

interface RoleContextValue {
  role: UserRole;
  setRole: (r: UserRole) => void;
  can: (action: Permission) => boolean;
}

export type Permission =
  | "manage:properties"
  | "manage:agents"
  | "manage:inquiries"
  | "view:analytics"
  | "manage:settings";

const rolePermissions: Record<UserRole, Permission[]> = {
  Admin: [
    "manage:properties",
    "manage:agents",
    "manage:inquiries",
    "view:analytics",
    "manage:settings",
  ],
  Manager: [
    "manage:properties",
    "manage:agents",
    "manage:inquiries",
    "view:analytics",
  ],
  Agent: ["manage:properties", "manage:inquiries"],
};

const RoleContext = React.createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = React.useState<UserRole>("Admin");

  React.useEffect(() => {
    const saved = localStorage.getItem("estate-role") as UserRole | null;
    if (saved) setRoleState(saved);
  }, []);

  const setRole = React.useCallback((r: UserRole) => {
    setRoleState(r);
    localStorage.setItem("estate-role", r);
  }, []);

  const can = React.useCallback(
    (action: Permission) => rolePermissions[role].includes(action),
    [role],
  );

  return (
    <RoleContext.Provider value={{ role, setRole, can }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = React.useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}
