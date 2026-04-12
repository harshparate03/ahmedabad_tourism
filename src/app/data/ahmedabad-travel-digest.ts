import { TravelDigestItem } from '../models/tourism.model';

/**
 * Curated planning notes for visitors — verify dates, tickets, and road closures
 * on official Gujarat / AMC / venue sites before travel (static student build).
 */
export const AHMEDABAD_TRAVEL_DIGEST: TravelDigestItem[] = [
  {
    id: 'kite-festival',
    headline: 'International Kite Festival (Uttarayan)',
    summary:
      'Ahmedabad is a major hub for Uttarayan in January: rooftops fill with kite flyers and the Sabarmati riverfront often hosts public programming. Expect hotel demand spikes; book early and plan for road restrictions near festival venues.',
    category: 'Festival',
    lastReviewed: '2026-04-11',
    sourceLabel: 'Gujarat Tourism — festivals',
    sourceUrl: 'https://www.gujarattourism.com/',
  },
  {
    id: 'navratri',
    headline: 'Navratri garba season',
    summary:
      'Night garba draws huge crowds each autumn; traffic around major grounds is heavy after dusk. Carry ID where venues require registration, and choose footwear you can move safely in on temporary flooring.',
    category: 'Festival',
    lastReviewed: '2026-04-11',
    sourceLabel: 'Gujarat Tourism — festivals',
    sourceUrl: 'https://www.gujarattourism.com/',
  },
  {
    id: 'heritage-walk',
    headline: 'Municipal heritage walks in the walled city',
    summary:
      'AMC promotes guided heritage circuits through pols and monuments; slots can sell out on weekends. Book only through official AMC / partnered channels so fees support conservation staff rather than unauthorised touts.',
    category: 'Heritage',
    lastReviewed: '2026-04-11',
    sourceLabel: 'Ahmedabad Municipal Corporation portal',
    sourceUrl: 'https://ahmedabadcity.gov.in/',
  },
  {
    id: 'riverfront',
    headline: 'Sabarmati Riverfront promenades',
    summary:
      'The east and west banks offer walking and cycling paths, gardens, and periodic cultural events. Evening crowds are largest on weekends; check AMC notices for maintenance closures before planning photography walks.',
    category: 'Infrastructure',
    lastReviewed: '2026-04-11',
    sourceLabel: 'Sabarmati Riverfront Development Corporation Ltd.',
    sourceUrl: 'https://www.srfdcl.in/',
  },
  {
    id: 'heat',
    headline: 'Summer heat (March–June)',
    summary:
      'Daytime temperatures frequently cross 38–42 °C. Schedule outdoor heritage walks for early morning, carry water, and prefer covered transport between Bhadra Fort, mosques, and pols.',
    category: 'Seasonal',
    lastReviewed: '2026-04-11',
    sourceLabel: 'India Meteorological Department',
    sourceUrl: 'https://mausam.imd.gov.in/',
  },
  {
    id: 'unesco',
    headline: 'Historic City of Ahmadabad (UNESCO)',
    summary:
      'The walled city’s wooden architecture, pols, and monuments are part of a World Heritage ensemble. Hire heritage walk guides registered with AMC or INTACH for context and to support regulated tourism.',
    category: 'Heritage',
    lastReviewed: '2026-04-11',
    sourceLabel: 'UNESCO World Heritage Centre',
    sourceUrl: 'https://whc.unesco.org/en/list/1551/',
  },
];
