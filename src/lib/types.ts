export type PropertyType =
  | "House"
  | "Apartment"
  | "Villa"
  | "Penthouse"
  | "Townhouse"
  | "Condo"
  | "Land";

export type PropertyStatus =
  | "For Sale"
  | "Pending"
  | "Sold"
  | "Off Market"
  | "Draft";

export interface Property {
  id: string;
  title: string;
  description: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  garage: number;
  area: number; // square footage
  type: PropertyType;
  status: PropertyStatus;
  amenities: string[];
  images: string[];
  featured: boolean;
  published: boolean;
  agentId: string;
  views: number;
  lat: number;
  lng: number;
  yearBuilt: number;
  createdAt: string;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  bio: string;
  photo: string;
  active: boolean;
  rating: number;
  sales: number;
  revenue: number;
  social: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export type InquiryStatus =
  | "New"
  | "Contacted"
  | "Appointment Scheduled"
  | "Negotiating"
  | "Closed"
  | "Lost";

export type LeadSource =
  | "Website"
  | "Referral"
  | "Social Media"
  | "Zillow"
  | "Walk-in";

export interface Inquiry {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  propertyId: string;
  message: string;
  status: InquiryStatus;
  source: LeadSource;
  agentId: string | null;
  notes: string[];
  createdAt: string;
}

export interface MonthlySales {
  month: string;
  sales: number;
  revenue: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export type UserRole = "Admin" | "Manager" | "Agent";
