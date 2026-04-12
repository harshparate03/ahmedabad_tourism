/**
 * Injectable service (`providedIn: 'root'`) exposing static tourism data as Observables
 * so components can practise async pipes / subscribe patterns without a backend.
 *
 * Content is written for traveller planning; hours/fees change — always confirm on
 * official venue or AMC / ASI notices before visiting.
 */
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { PLACES } from '../data/places.data';
import { Place, PlaceCategory, PLACE_CATEGORY_LABELS } from '../models/tourism.model';

@Injectable({ providedIn: 'root' })
export class PlaceService {
  getAllPlaces(): Observable<Place[]> {
    return of([...PLACES]).pipe(delay(50));
  }

  getPlaceById(id: string): Observable<Place | undefined> {
    return of(PLACES.find((p) => p.id === id)).pipe(delay(30));
  }

  searchPlaces(query: string): Observable<Place[]> {
    const q = query.trim().toLowerCase();
    if (!q) return of([...PLACES]);
    const filtered = PLACES.filter((p) => {
      const catLabel = PLACE_CATEGORY_LABELS[p.placeCategory].toLowerCase();
      const hay = `${p.name} ${p.shortDescription} ${p.description} ${p.area} ${p.bestTimeToVisit} ${p.practicalNotes} ${p.tags.join(' ')} ${catLabel}`.toLowerCase();
      return hay.includes(q);
    });
    return of(filtered);
  }

  filterByCategory(places: Place[], category: PlaceCategory | 'all'): Place[] {
    if (category === 'all') return places;
    return places.filter((p) => p.placeCategory === category);
  }
}
