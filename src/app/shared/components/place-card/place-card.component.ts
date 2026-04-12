import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PLACE_CATEGORY_LABELS, Place } from '../../../models/tourism.model';
import { PlaceClosedHighlightDirective } from '../../directives/place-closed-highlight.directive';

@Component({
  selector: 'app-place-card',
  imports: [CommonModule, RouterLink, PlaceClosedHighlightDirective],
  templateUrl: './place-card.component.html',
  styleUrl: './place-card.component.css',
})
export class PlaceCardComponent {
  readonly categoryLabels = PLACE_CATEGORY_LABELS;

  /** Parent passes attraction data via @Input (component reusability). */
  @Input({ required: true }) place!: Place;
  @Input() isFavorite = false;
  @Output() favoriteToggle = new EventEmitter<string>();

  onFavClick(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.favoriteToggle.emit(this.place.id);
  }
}
