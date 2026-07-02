"use client";

import * as React from "react";
import { Building2, Moon, RefreshCw, Sun, UserCog } from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { useData } from "@/components/dashboard/data-store";
import { useRole } from "@/components/dashboard/role-provider";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { SITE } from "@/lib/constants";

export default function SettingsPage() {
  const { reset } = useData();
  const { role } = useRole();
  const { theme, setTheme } = useTheme();
  const [confirmReset, setConfirmReset] = React.useState(false);

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your workspace preferences and demo data."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-display text-lg">
              <Building2 className="h-5 w-5 text-accent" /> Company profile
            </CardTitle>
            <CardDescription>
              Basic information shown across your site.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label>Company name</Label>
              <Input defaultValue={SITE.name} />
            </div>
            <div className="space-y-1.5">
              <Label>Contact email</Label>
              <Input defaultValue={SITE.email} />
            </div>
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input defaultValue={SITE.phone} />
            </div>
            <Button onClick={() => toast.success("Profile saved")}>
              Save changes
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display text-lg">
                <UserCog className="h-5 w-5 text-accent" /> Access
              </CardTitle>
              <CardDescription>
                Your current role determines what you can manage.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between rounded-xl border border-border px-4 py-3">
                <span className="text-sm">Active role</span>
                <Badge>{role}</Badge>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Switch roles from the badge in the top bar to preview
                permissions.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-display text-lg">Appearance</CardTitle>
              <CardDescription>Choose your preferred theme.</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-3">
              <Button
                variant={theme === "light" ? "default" : "outline"}
                onClick={() => setTheme("light")}
              >
                <Sun /> Light
              </Button>
              <Button
                variant={theme === "dark" ? "default" : "outline"}
                onClick={() => setTheme("dark")}
              >
                <Moon /> Dark
              </Button>
              <Button
                variant={theme === "system" ? "default" : "outline"}
                onClick={() => setTheme("system")}
              >
                System
              </Button>
            </CardContent>
          </Card>

          <Card className="border-destructive/30">
            <CardHeader>
              <CardTitle className="font-display text-lg text-destructive">
                Danger zone
              </CardTitle>
              <CardDescription>
                Reset all properties, agents, and leads back to the original
                demo data.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="destructive"
                onClick={() => setConfirmReset(true)}
              >
                <RefreshCw /> Reset demo data
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={confirmReset}
        onOpenChange={setConfirmReset}
        title="Reset demo data?"
        description="All your changes will be discarded and the original sample data restored."
        destructive
        confirmLabel="Reset"
        onConfirm={() => {
          reset();
          toast.success("Demo data restored");
        }}
      />
    </div>
  );
}
