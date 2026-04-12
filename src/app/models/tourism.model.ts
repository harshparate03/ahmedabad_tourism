/** Curated attraction grouping for filters and browsing. */
export type PlaceCategory =
  | 'heritage-historical'
  | 'religious-spiritual'
  | 'museums-culture'
  | 'modern-recreation'
  | 'hidden-gems';

export const PLACE_CATEGORY_LABELS: Record<PlaceCategory, string> = {
  'heritage-historical': 'Heritage & historical',
  'religious-spiritual': 'Religious & spiritual',
  'museums-culture': 'Museums & culture',
  'modern-recreation': 'Modern & recreation',
  'hidden-gems': 'Hidden & lesser-known',
};

/** Timings, fees, and booking — confirm on official sites before travel. */
export interface PlaceAdmission {
  timings: string;
  fees: string;
  booking: string;
}

export interface Place {
  id: string;
  name: string;
  shortDescription: string;
  /** Longer narrative history / experience. */
  description: string;
  /** Representative photo (prefer Wikimedia Commons for monuments). */
  imageUrl: string;
  imageAlt?: string;
  /** Primary grouping for the Places directory. */
  placeCategory: PlaceCategory;
  /** Entry, hours, and reservations in a structured block (also see practicalNotes). */
  admission: PlaceAdmission;
  tags: string[];
  /** When true, UI highlights possible closure — always confirm locally. */
  isTemporarilyClosed?: boolean;
  /** Editorial aggregate for sorting cards (not a formal audit). */
  rating: number;
  area: string;
  /** Climate / crowd guidance for planning. */
  bestTimeToVisit: string;
  /** Hours, entry, booking rules — woven into one traveller-facing block. */
  practicalNotes: string;
  officialUrl?: string;
  mapEmbedUrl?: string;
}

export type HotelTier = 'budget' | 'mid' | 'luxury' | 'heritage-boutique';

export interface Hotel {
  id: string;
  name: string;
  /** Midpoint for filters / demo pricing (verify live rates before booking). */
  pricePerNight: number;
  /** Typical published band for travellers (indicative). */
  priceBandLabel: string;
  tier: HotelTier;
  rating: number;
  location: string;
  amenities: string[];
  /** Location- or brand-representative image; caption clarifies when not the façade. */
  imageUrl: string;
  imageAlt?: string;
  imageCaption?: string;
  description: string;
  /** Why guests shortlist this property in Ahmedabad. */
  whyTravelersPick: string;
}

export type FoodCategory = 'street-food' | 'main-meals' | 'sweets-desserts' | 'drinks';

export const FOOD_CATEGORY_LABELS: Record<FoodCategory, string> = {
  'street-food': 'Street food',
  'main-meals': 'Main meals',
  'sweets-desserts': 'Sweets & desserts',
  drinks: 'Drinks',
};

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  /** Where in Ahmedabad visitors commonly try this dish. */
  whereToTry: string;
  foodCategory: FoodCategory;
  imageUrl: string;
  imageAlt?: string;
}

export type RestaurantCategory = 'fine-dining' | 'street-food' | 'cafes';

export const RESTAURANT_CATEGORY_LABELS: Record<RestaurantCategory, string> = {
  'fine-dining': 'Fine dining',
  'street-food': 'Street food',
  cafes: 'Cafés & light bites',
};

export interface Restaurant {
  id: string;
  name: string;
  restaurantCategory: RestaurantCategory;
  cuisineType: string;
  specialty: string;
  area: string;
  /** Atmosphere in a few words. */
  vibe: string;
  rating: number;
  priceForTwo: number;
  /** Human-readable band, e.g. "₹400–800 for snacks". */
  priceBandLabel: string;
  /** Cultural / culinary note for Ahmedabad visitors. */
  notableFor: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface Review {
  id: string;
  author: string;
  comment: string;
  rating: number;
  date: string;
}

/** Curated slow-changing items; cross-check dates with official sources before travel. */
export interface TravelDigestItem {
  id: string;
  headline: string;
  summary: string;
  category: 'Festival' | 'Seasonal' | 'Infrastructure' | 'Heritage';
  /** ISO date this blurb was last reviewed for the student build. */
  lastReviewed: string;
  sourceLabel: string;
  sourceUrl: string;
}
