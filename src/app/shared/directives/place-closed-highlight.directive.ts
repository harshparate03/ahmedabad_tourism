import { Directive, HostBinding, Input } from '@angular/core';

/**
 * Highlights cards when a place is temporarily closed / overdue for reopening.
 * Usage: <article [appPlaceClosedHighlight]="place.isTemporarilyClosed">
 */
@Directive({
  selector: '[appPlaceClosedHighlight]',
  standalone: true,
})
export class PlaceClosedHighlightDirective {
  @Input('appPlaceClosedHighlight') closed = false;

  @HostBinding('class.place-closed') get isClosed(): boolean {
    return !!this.closed;
  }
}
