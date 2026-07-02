"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import { useData } from "@/components/dashboard/data-store";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { Agent } from "@/lib/types";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone"),
  position: z.string().min(2, "Position is required"),
  photo: z.string().url("Enter a valid photo URL").or(z.literal("")),
  bio: z.string().min(10, "Add a short bio"),
});
type FormValues = z.infer<typeof schema>;

const DEFAULT_PHOTO = "https://randomuser.me/api/portraits/lego/1.jpg";

export function AgentFormDialog({
  open,
  onOpenChange,
  agent,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  agent?: Agent | null;
}) {
  const { addAgent, updateAgent } = useData();
  const isEdit = !!agent;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  React.useEffect(() => {
    if (open) {
      reset({
        name: agent?.name ?? "",
        email: agent?.email ?? "",
        phone: agent?.phone ?? "",
        position: agent?.position ?? "Sales Agent",
        photo: agent?.photo ?? "",
        bio: agent?.bio ?? "",
      });
    }
  }, [open, agent, reset]);

  async function onSubmit(values: FormValues) {
    await new Promise((r) => setTimeout(r, 600));
    if (isEdit && agent) {
      updateAgent(agent.id, { ...values, photo: values.photo || agent.photo });
      toast.success("Agent updated", { description: values.name });
    } else {
      addAgent({
        ...values,
        photo: values.photo || DEFAULT_PHOTO,
        active: true,
        rating: 5,
        sales: 0,
        revenue: 0,
        social: {},
      });
      toast.success("Agent added", { description: values.name });
    }
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {isEdit ? "Edit agent" : "Add agent"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Update this team member's profile."
              : "Add a new advisor to your team."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="a-name">Full name</Label>
              <Input id="a-name" {...register("name")} />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="a-position">Position</Label>
              <Input id="a-position" {...register("position")} />
              {errors.position && (
                <p className="text-xs text-destructive">
                  {errors.position.message}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="a-email">Email</Label>
              <Input id="a-email" {...register("email")} />
              {errors.email && (
                <p className="text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="a-phone">Phone</Label>
              <Input id="a-phone" {...register("phone")} />
              {errors.phone && (
                <p className="text-xs text-destructive">{errors.phone.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="a-photo">Photo URL</Label>
            <Input
              id="a-photo"
              placeholder="https://…"
              {...register("photo")}
            />
            {errors.photo && (
              <p className="text-xs text-destructive">{errors.photo.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="a-bio">Bio</Label>
            <Textarea id="a-bio" rows={3} {...register("bio")} />
            {errors.bio && (
              <p className="text-xs text-destructive">{errors.bio.message}</p>
            )}
          </div>

          <div className="flex justify-end gap-3 border-t border-border pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin" /> : <Save />}
              {isEdit ? "Save changes" : "Add agent"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
