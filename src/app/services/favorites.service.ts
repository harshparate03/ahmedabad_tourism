import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

const STORAGE_KEY = 'amdavad_favorite_places';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly ids$ = new BehaviorSubject<Set<string>>(this.readFromStorage());

  /** Observable stream for components to react when favorites change */
  favoriteIds$ = this.ids$.asObservable();

  isFavorite(id: string): boolean {
    return this.ids$.value.has(id);
  }

  toggle(id: string): void {
    const next = new Set(this.ids$.value);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.persist(next);
  }

  private persist(set: Set<string>): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
    } catch {
      /* ignore quota / private mode */
    }
    this.ids$.next(set);
  }

  private readFromStorage(): Set<string> {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return new Set();
      const arr = JSON.parse(raw) as string[];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch {
      return new Set();
    }
  }
}
