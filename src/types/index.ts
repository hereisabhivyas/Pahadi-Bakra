export interface Document {
  id: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  published: boolean;
}
export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}
export type TripType = "climb" | "trek";
export interface ItineraryDay {
  day: number;
  title: string;
  elevation: string;
  description?: string;
}
export interface EquipmentGroup {
  name: string;
  items: string[];
  rentable?: boolean;
}
export interface Trip extends Document {
  type: TripType;
  name: string;
  region: string;
  duration: number;
  startCity: string;
  elevation: string;
  technical: number;
  physical: number;
  image: string;
  description: string;
  overview?: string;
  bestTime?: string;
  price?: number;
  featured?: boolean;
  itinerary?: ItineraryDay[];
  includes?: string[];
  excludes?: string[];
  equipment?: EquipmentGroup[];
  gettingHere?: string;
}
export interface Guide extends Document {
  name: string;
  role: string;
  image: string;
  bio: string;
  credentials?: string[];
}
export interface Project extends Document {
  name: string;
  location: string;
  description: string;
  image: string;
  status: "Current" | "Completed";
}
export interface GovernmentProject extends Document {
  name: string;
  description: string;
  image: string;
}
export interface Enquiry {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  regarding: "Expedition Enquiry" | "Project Tie-Up or Collaboration" | "General Enquiry";
  trip?: string;
  preferredDates?: string;
  message: string;
  consent: boolean;
  website?: string;
}
export interface SiteConfig extends Document {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  hours: string[];
  social: { name: string; url: string }[];
}
export interface BlogPost extends Document {
  title: string;
  excerpt: string;
  image: string;
  author: string;
  body: string[];
}
export type PeakKind = "peak" | "pass";
export interface PeakVideo {
  provider: "youtube" | "vimeo";
  /** YouTube video ID (e.g. "dQw4w9WgXcQ") or Vimeo numeric ID. */
  id: string;
  title: string;
}
export interface Valley extends Document {
  name: string;
  region: string;
  summary: string;
}
export interface Peak extends Document {
  name: string;
  kind: PeakKind;
  elevationM: number;
  lat: number;
  lng: number;
  /** True until the guides confirm the position from a GPS track. */
  coordsApproximate: boolean;
  region: string;
  valleyId: string;
  summary: string;
  /** Keys from src/data/images.ts. */
  photos: string[];
  videos: PeakVideo[];
  /** Slugs from src/data/trips.ts that climb or cross this feature. */
  tripSlugs: string[];
}
