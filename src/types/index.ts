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
  image: ImageInput;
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
  image: ImageInput;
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
  image: ImageInput;
  bio: string;
  credentials?: string[];
}
export interface Project extends Document {
  name: string;
  location: string;
  description: string;
  image: ImageInput;
  status: "Current" | "Completed";
}
export interface GovernmentProject extends Document {
  name: string;
  description: string;
  image: ImageInput;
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
  image: ImageInput;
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
  photos: ImageInput[];
  videos: PeakVideo[];
  /** Slugs from src/data/trips.ts that climb or cross this feature. */
  tripSlugs: string[];
}

/** An image uploaded through the admin app. Legacy content may still use a string key from src/data/images.ts. */
export interface MediaRef {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}
export type ImageInput = string | MediaRef;
export type IconName =
  | "route"
  | "users"
  | "shield"
  | "backpack"
  | "footprints"
  | "leaf"
  | "mountain"
  | "compass"
  | "calendar"
  | "map";
export interface PageButton {
  label: string;
  href: string;
}
/** Sections an editor can add, remove, hide and reorder. One renderer per type lives in components/sections. */
export type PageSection =
  | {
      id: string;
      type: "hero";
      visible: boolean;
      data: {
        eyebrow?: string;
        title: string;
        subtitle?: string;
        image?: ImageInput;
        buttons?: PageButton[];
      };
    }
  | {
      id: string;
      type: "richText";
      visible: boolean;
      data: { eyebrow?: string; heading?: string; body: string[]; size?: "normal" | "lead" };
    }
  | {
      id: string;
      type: "imageText";
      visible: boolean;
      data: {
        heading: string;
        body: string[];
        image: ImageInput;
        icon?: IconName;
        number?: string;
        flip?: boolean;
      };
    }
  | {
      id: string;
      type: "cards";
      visible: boolean;
      data: {
        eyebrow?: string;
        heading?: string;
        items: {
          title: string;
          text: string;
          image?: ImageInput;
          icon?: IconName;
          number?: string;
        }[];
      };
    }
  | {
      id: string;
      type: "stats";
      visible: boolean;
      data: { items: { value: string; label: string }[] };
    }
  | { id: string; type: "quote"; visible: boolean; data: { text: string; author?: string } }
  | {
      id: string;
      type: "gallery";
      visible: boolean;
      data: { heading?: string; images: ImageInput[] };
    }
  | {
      id: string;
      type: "tripGrid";
      visible: boolean;
      data: {
        eyebrow?: string;
        heading: string;
        tripType?: TripType;
        region?: string;
        limit?: number;
      };
    }
  | {
      id: string;
      type: "cta";
      visible: boolean;
      data: { title: string; text?: string; button?: PageButton };
    };
export interface PageDoc extends Document {
  title: string;
  seo: { title: string; description: string; image?: ImageInput; noindex?: boolean };
  sections: PageSection[];
}
export interface FaqGroup {
  title: string;
  items: { q: string; a: string }[];
}
export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  published: boolean;
}
