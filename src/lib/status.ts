import type { InquiryStatus, PropertyStatus } from "./types";

type BadgeVariant =
  | "default"
  | "accent"
  | "secondary"
  | "outline"
  | "success"
  | "warning"
  | "destructive"
  | "info";

export const propertyStatusVariant: Record<PropertyStatus, BadgeVariant> = {
  "For Sale": "success",
  Pending: "warning",
  Sold: "secondary",
  "Off Market": "outline",
  Draft: "outline",
};

export const inquiryStatusVariant: Record<InquiryStatus, BadgeVariant> = {
  New: "info",
  Contacted: "default",
  "Appointment Scheduled": "warning",
  Negotiating: "accent",
  Closed: "success",
  Lost: "destructive",
};
