import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { PLACE_CATEGORY_LABELS, Place, Review } from '../../models/tourism.model';
import { FavoritesService } from '../../services/favorites.service';
import { PlaceService } from '../../services/place.service';
import { PlaceClosedHighlightDirective } from '../../shared/directives/place-closed-highlight.directive';

@Component({
  selector: 'app-place-detail',
  imports: [CommonModule, RouterLink, PlaceClosedHighlightDirective],
  templateUrl: './place-detail.component.html',
  styleUrl: './place-detail.component.css',
})
export class PlaceDetailComponent implements OnInit {
  readonly categoryLabels = PLACE_CATEGORY_LABELS;
  place: Place | null = null;
  mapEmbedUrl: SafeResourceUrl | null = null;
  notFound = false;

  /** Sample editorial reviews — not sourced from live APIs. */
  reviews: Review[] = [
    {
      id: 'r1',
      author: 'Aanya Shah',
      comment: 'Arrive early for photographs and carry water if visiting in April.',
      rating: 5,
      date: '2025-03-12',
    },
    {
      id: 'r2',
      author: 'Dev Mehta',
      comment: 'Heritage walks pair well with this stop—wear comfortable shoes.',
      rating: 4,
      date: '2025-04-02',
    },
  ];

  isFavorite = false;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly places: PlaceService,
    private readonly favorites: FavoritesService,
    private readonly sanitizer: DomSanitizer,
  ) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(switchMap((params) => this.places.getPlaceById(params.get('id') ?? '')))
      .subscribe((p) => {
        if (!p) {
          this.place = null;
          this.mapEmbedUrl = null;
          this.notFound = true;
          return;
        }
        this.notFound = false;
        this.place = p;
        this.mapEmbedUrl = p.mapEmbedUrl
          ? this.sanitizer.bypassSecurityTrustResourceUrl(p.mapEmbedUrl)
          : null;
        this.isFavorite = this.favorites.isFavorite(p.id);
      });
  }

  toggleFavorite(): void {
    const id = this.place?.id;
    if (!id) return;
    this.favorites.toggle(id);
    this.isFavorite = this.favorites.isFavorite(id);
  }
}
