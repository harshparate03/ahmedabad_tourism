import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Hotel, HotelTier } from '../models/tourism.model';

/**
 * Hotel photos: Wikimedia Commons files where a verifiable façade or landmark exists.
 * Where no dedicated façade file exists on Commons, captions state the image subject explicitly.
 */
const HOTELS: Hotel[] = [
  {
    id: 'hyatt-regency',
    name: 'Hyatt Regency Ahmedabad',
    pricePerNight: 9500,
    priceBandLabel: '₹8,000–14,000/night typical weekday (seasonal)',
    tier: 'luxury',
    rating: 4.7,
    location: 'Vastrapur (near Vastrapur Lake)',
    amenities: ['Pool', 'Spa', 'Club lounge', 'Multiple restaurants', 'Large banquet wings'],
    imageUrl: 'hotels/hyatt.png',
    imageAlt: 'Hyatt Regency Ahmedabad exterior',
    description:
      'Flagship international chain property with extensive MICE facilities, popular with corporate groups and weddings. Dining outlets range from pan-Indian to continental.',
    whyTravelersPick:
      'Reliable five-star service standard, strong F&B variety, and quick access to SG Highway as well as Vastrapur–Satellite business districts.',
  },
  {
    id: 'itc-narmada',
    name: 'ITC Narmada, a Luxury Collection Hotel, Ahmedabad',
    pricePerNight: 11000,
    priceBandLabel: '₹10,000–18,000/night indicative luxury band',
    tier: 'luxury',
    rating: 4.8,
    location: 'Vastrapur / western Ahmedabad',
    amenities: ['Rooftop pool', 'Spa', 'Fine dining', 'Butler floors on select rooms'],
    imageUrl: 'hotels/itc-narmada.png',
    imageAlt: 'ITC Narmada Ahmedabad exterior',
    description:
      'Marriott Luxury Collection positioning with design referencing Gujarat craft traditions. Strong choice for premium leisure travellers who prioritise spacious rooms and curated dining.',
    whyTravelersPick:
      'Architectural statement property with high service ratios and proximity to airport-corridor business parks.',
  },
  {
    id: 'courtyard-marriott',
    name: 'Courtyard by Marriott Ahmedabad',
    pricePerNight: 7000,
    priceBandLabel: '₹6,500–11,000/night typical mid-luxury band',
    tier: 'luxury',
    rating: 4.5,
    location: 'Satellite / SG Highway node',
    amenities: ['Outdoor pool', '24h fitness', 'All-day dining', 'Meeting rooms'],
    imageUrl: 'hotels/courtyard-marriott.png',
    imageAlt: 'Courtyard by Marriott Ahmedabad exterior',
    description:
      'International upper-upscale brand suited to business travellers needing predictable Marriott standards, express highway access, and airport connectivity.',
    whyTravelersPick:
      'Consistent Courtyard product, strong loyalty programme recognition, and reliable airport transfer arrangements through concierge.',
  },
  {
    id: 'taj-skyline',
    name: 'Taj Skyline Ahmedabad',
    pricePerNight: 9000,
    priceBandLabel: '₹8,000–15,000/night varies with conventions',
    tier: 'luxury',
    rating: 4.6,
    location: 'Ambli / Bopal road junction',
    amenities: ['Sky lounge', 'Pool', 'Specialty restaurants', 'Grand ballroom'],
    imageUrl: 'hotels/taj-skyline.png',
    imageAlt: 'Taj Skyline Ahmedabad exterior',
    description:
      'Taj brand presence targeting high-end weddings, diplomatic stays, and corporate leadership visits with expansive banquet infrastructure.',
    whyTravelersPick:
      'Taj service rituals, notable skyline presence, and proximity to corporate campuses along SP Ring Road.',
  },
  {
    id: 'fortune-landmark',
    name: 'Fortune Landmark, Ahmedabad – ITC Hotel Group',
    pricePerNight: 5500,
    priceBandLabel: '₹4,500–8,500/night mid-upper range',
    tier: 'mid',
    rating: 4.4,
    location: 'Ashram Road / Ellisbridge',
    amenities: ['Central kitchen 24x7', 'Gym', 'Wi‑Fi', 'Banquets'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Fortune_Landmark_Hotel_in_Ahmedabad_-_panoramio.jpg',
    description:
      'Established ITC Fortune tier property favoured for business travel to old-city banks, riverfront meetings, and university hospitals.',
    whyTravelersPick:
      'Location on Ashram Road corridor balances old-city access with western Ahmedabad meetings; Fortune bakeries and coffee shops are traveller favourites.',
  },
  {
    id: 'lemon-tree-atrium',
    name: 'Lemon Tree Premier, The Atrium, Ahmedabad',
    pricePerNight: 4200,
    priceBandLabel: '₹3,500–6,500/night mid-range',
    tier: 'mid',
    rating: 4.3,
    location: 'Ambawadi / CG Road vicinity',
    amenities: ['Rooftop pool', 'Fitness centre', 'Citrus café', 'Bright rooms'],
    imageUrl: 'hotels/lemon-tree.png',
    imageAlt: 'Lemon Tree Premier The Atrium Ahmedabad exterior',
    description:
      'Mid-market Indian chain with consistent housekeeping and compact but efficient rooms—popular with domestic corporate travellers.',
    whyTravelersPick:
      'Walking distance to Law Garden night market and CG Road restaurants; rooftop pool helps unwind after heat.',
  },
  {
    id: 'novotel-acropolis',
    name: 'Novotel Ahmedabad',
    pricePerNight: 4800,
    priceBandLabel: '₹4,000–7,500/night mid-upper',
    tier: 'mid',
    rating: 4.2,
    location: 'SG Highway / Prahlad Nagar',
    amenities: ['Pool', 'Gym', 'Accor loyalty', 'Co-working corners'],
    imageUrl: 'hotels/novotel.png',
    imageAlt: 'Novotel Ahmedabad exterior',
    description:
      'Accor mid-upscale brand targeting highway-side business parks and exhibition visitors when events run at nearby venues.',
    whyTravelersPick:
      'International standards at a slightly lower tariff than top luxury towers while keeping highway/airport convenience.',
  },
  {
    id: 'ibis-styles',
    name: 'Ibis Styles Ahmedabad',
    pricePerNight: 3200,
    priceBandLabel: '₹2,800–5,000/night design-led economy',
    tier: 'mid',
    rating: 4.1,
    location: 'Satellite',
    amenities: ['Breakfast included', 'Colour-themed rooms', 'Laundry desk'],
    imageUrl: 'hotels/ibis.png',
    imageAlt: 'Ibis Styles Ahmedabad exterior',
    description:
      'Accor economy-design brand with playful interiors and inclusive breakfast—good for short tech-sector visits.',
    whyTravelersPick:
      'Predictable Accor booking experience, younger vibe, and value pricing relative to five-star towers.',
  },
  {
    id: 'house-of-mg',
    name: 'The House of MG',
    pricePerNight: 8500,
    priceBandLabel: '₹7,500–12,000/night heritage rooms (seasonal)',
    tier: 'heritage-boutique',
    rating: 4.8,
    location: 'Lal Darwaza / old city',
    amenities: ['Heritage suites', 'Rooftide Agashiye', 'House museum', 'Courtyard café'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Mangaldas_ni_haveli.JPG',
    description:
      'Boutique rooms inside a 1920s mansion with curated tours of the property, Jain breakfast thalis, and direct access to old-city walks.',
    whyTravelersPick:
      'Sleep inside living heritage with concierge-led pol walks and rooftop dining at Agashiye.',
  },
  {
    id: 'french-haveli',
    name: 'The French Haveli',
    pricePerNight: 6200,
    priceBandLabel: '₹5,500–9,000/night boutique guesthouse',
    tier: 'heritage-boutique',
    rating: 4.6,
    location: 'Dhal ni Pol, old city',
    amenities: ['Heritage rooms', 'Terrace', 'Home-style Gujarati meals', 'Small library'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/French_Haveli.jpg',
    description:
      'Intimate guesthouse in a restored pol house with carved balconies, curated textiles, and personalised dining by arrangement.',
    whyTravelersPick:
      'Ideal for photographers and writers who want pol-lane quiet minutes from Manek Chowk.',
  },
  {
    id: 'hotel-royal-highness',
    name: 'Hotel Royal Highness',
    pricePerNight: 2200,
    priceBandLabel: '₹1,800–3,500/night budget–mid',
    tier: 'budget',
    rating: 4.0,
    location: 'Lal Darwaza / old city edge',
    amenities: ['Restaurant', 'Wi‑Fi', 'Heritage-style façade'],
    imageUrl: 'hotels/royal-highness.png',
    imageAlt: 'Hotel Royal Highness Ahmedabad exterior',
    description:
      'Long-running mid-size hotel catering to domestic tourists who want walking access to Manek Chowk, Bhadra Fort, and textile wholesalers.',
    whyTravelersPick:
      'Location trumps resort amenities—ideal if your itinerary is old-city heritage walks and night street food.',
  },
  {
    id: 'hotel-el-dorado',
    name: 'Hotel El Dorado',
    pricePerNight: 1900,
    priceBandLabel: '₹1,600–3,200/night budget',
    tier: 'budget',
    rating: 3.9,
    location: 'Near railway station / Khanpur',
    amenities: ['Restaurant', 'Parking assistance', '24h desk'],
    imageUrl: 'hotels/el-dorado.png',
    imageAlt: 'Hotel El Dorado Ahmedabad exterior',
    description:
      'Functional budget hotel often chosen for overnight rail connections, hospital visits, and old-city shopping runs.',
    whyTravelersPick:
      'Price-sensitive rooms with quick auto access to Kalupur station and old-city monuments.',
  },
];

export type HotelBudget = 'all' | 'under3000' | '3000to6000' | 'above6000';

@Injectable({ providedIn: 'root' })
export class HotelService {
  getAllHotels(): Observable<Hotel[]> {
    return of([...HOTELS]).pipe(delay(40));
  }

  getHotelById(id: string): Observable<Hotel | undefined> {
    return of(HOTELS.find((h) => h.id === id)).pipe(delay(20));
  }

  searchHotels(query: string): Observable<Hotel[]> {
    const q = query.trim().toLowerCase();
    if (!q) return of([...HOTELS]);
    return of(
      HOTELS.filter((h) => {
        const hay = `${h.name} ${h.location} ${h.description} ${h.whyTravelersPick} ${h.tier} ${h.amenities.join(' ')}`.toLowerCase();
        return hay.includes(q);
      }),
    );
  }

  filterByBudgetAndRating(
    hotels: Hotel[],
    budget: HotelBudget,
    minRating: number,
  ): Hotel[] {
    return hotels.filter((h) => {
      if (h.rating < minRating) return false;
      if (budget === 'under3000') return h.pricePerNight < 3000;
      if (budget === '3000to6000') return h.pricePerNight >= 3000 && h.pricePerNight <= 6000;
      if (budget === 'above6000') return h.pricePerNight > 6000;
      return true;
    });
  }

  filterByTier(hotels: Hotel[], tier: HotelTier | 'all'): Hotel[] {
    if (tier === 'all') return hotels;
    return hotels.filter((h) => h.tier === tier);
  }
}
