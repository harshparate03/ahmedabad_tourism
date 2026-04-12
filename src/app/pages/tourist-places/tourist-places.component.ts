import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { PLACE_CATEGORY_LABELS, Place, PlaceCategory } from '../../models/tourism.model';
import { FavoritesService } from '../../services/favorites.service';
import { PlaceService } from '../../services/place.service';
import { PlaceCardComponent } from '../../shared/components/place-card/place-card.component';

@Component({
  selector: 'app-tourist-places',
  imports: [CommonModule, FormsModule, PlaceCardComponent],
  templateUrl: './tourist-places.component.html',
  styleUrl: './tourist-places.component.css',
})
export class TouristPlacesComponent implements OnInit, OnDestroy {
  places: Place[] = [];
  query = '';
  category: PlaceCategory | 'all' = 'all';
  showFilters = true;
  private sub?: Subscription;
  private favSub?: Subscription;
  /** Snapshot used with *ngFor cards for favorited styling via data from service. */
  favoriteIds = new Set<string>();

  readonly categoryOptions: { id: PlaceCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All categories' },
    ...(Object.keys(PLACE_CATEGORY_LABELS) as PlaceCategory[]).map((id) => ({
      id,
      label: PLACE_CATEGORY_LABELS[id],
    })),
  ];

  constructor(
    private readonly placeService: PlaceService,
    private readonly favorites: FavoritesService,
  ) {}

  ngOnInit(): void {
    this.sub = this.placeService.getAllPlaces().subscribe(() => this.applyFilters());
    this.favSub = this.favorites.favoriteIds$.subscribe((ids) => (this.favoriteIds = new Set(ids)));
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    this.favSub?.unsubscribe();
  }

  applyFilters(): void {
    this.placeService.searchPlaces(this.query).subscribe((p) => {
      this.places = this.placeService.filterByCategory(p, this.category);
    });
  }

  toggleFavorite(id: string): void {
    this.favorites.toggle(id);
  }

  isFavorite(id: string): boolean {
    return this.favoriteIds.has(id);
  }
}
