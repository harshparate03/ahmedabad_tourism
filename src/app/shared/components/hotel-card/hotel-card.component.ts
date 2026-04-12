import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Hotel } from '../../../models/tourism.model';

@Component({
  selector: 'app-hotel-card',
  imports: [CommonModule],
  templateUrl: './hotel-card.component.html',
  styleUrl: './hotel-card.component.css',
})
export class HotelCardComponent {
  @Input({ required: true }) hotel!: Hotel;
  @Output() bookNow = new EventEmitter<Hotel>();

  tierLabel(tier: Hotel['tier']): string {
    const labels: Record<Hotel['tier'], string> = {
      budget: 'Budget',
      mid: 'Mid-range',
      luxury: 'Luxury',
      'heritage-boutique': 'Heritage / boutique',
    };
    return labels[tier];
  }

  book(): void {
    this.bookNow.emit(this.hotel);
  }
}
