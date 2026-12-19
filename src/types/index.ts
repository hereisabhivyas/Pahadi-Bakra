export interface Document {
  id: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  published: boolean;
}
export interface ImageAsset {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
}
export type TripType = "climb" | "trek" | "ski";
export interface ItineraryDay {
  day: number;
  dayLabel?: string;
  title: string;
  elevation: string;
  description?: string;
  walking?: string;
  overnight?: string;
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
  regions?: string[];
  duration: number;
  startCity: string;
  elevation: string;
  technical: number;
  physical: number;
  image: string;
  description: string;
  overview?: string;
  expect?: string;
  bestTime?: string;
  price?: number;
  featured?: boolean;
  fitness?: string;
  difficulty?: string;
  skiLevel?: string;
  itinerary?: ItineraryDay[];
  includes?: string[];
  excludes?: string[];
  equipment?: EquipmentGroup[];
  gettingHere?: string;
}
export interface RegionTripRow {
  name: string;
  type: TripType;
  days: number;
  price?: number;
  slug?: string;
  note?: string;
}
export type MapPointKind = "town" | "roadhead" | "peak" | "pass" | "lake" | "monastery" | "glacier";
export interface RegionMapPoint {
  name: string;
  kind: MapPointKind;
  lat: number;
  lng: number;
}
export interface RegionMonths {
  /** Month numbers 1 to 12. */
  good: number[];
  possible: number[];
  ski: number[];
}
export interface Region extends Document {
  name: string;
  shortName: string;
  tagline: string;
  image: string;
  lat: number;
  lng: number;
  cardFacts: string[];
  cardSeason: string;
  months: RegionMonths;
  /** Approximate positions. TODO: replace with surveyed points from the guides GPS tracks. */
  mapPoints: RegionMapPoint[];
  roadhead: string;
  nearestTown: string;
  altitudeRange: string;
  bestMonths: string;
  distance: string;
  overview: string[];
  different: string[];
  access: string;
  goodToKnow: string;
  accessNote?: string;
  season: { good: string; possible: string; notes: string };
  recce?: string;
  seoTitle: string;
  seoDescription: string;
  trips: RegionTripRow[];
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
