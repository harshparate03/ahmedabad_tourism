import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Hotel, HotelTier } from '../../models/tourism.model';
import { HotelBudget, HotelService } from '../../services/hotel.service';
import { HotelCardComponent } from '../../shared/components/hotel-card/hotel-card.component';

@Component({
  selector: 'app-hotels',
  imports: [CommonModule, FormsModule, HotelCardComponent],
  templateUrl: './hotels.component.html',
  styleUrl: './hotels.component.css',
})
export class HotelsComponent implements OnInit {
  hotels: Hotel[] = [];
  filtered: Hotel[] = [];
  query = '';
  budget: HotelBudget = 'all';
  minRating = 3.5;
  showFilters = true;
  tier: HotelTier | 'all' = 'all';

  tierOptions: { id: HotelTier | 'all'; label: string }[] = [
    { id: 'all', label: 'All tiers' },
    { id: 'luxury', label: 'Luxury' },
    { id: 'mid', label: 'Mid-range' },
    { id: 'heritage-boutique', label: 'Heritage / boutique' },
    { id: 'budget', label: 'Budget' },
  ];

  budgetOptions: { id: HotelBudget; label: string }[] = [
    { id: 'all', label: 'All budgets' },
    { id: 'under3000', label: 'Under ₹3,000 / night' },
    { id: '3000to6000', label: '₹3,000 – ₹6,000' },
    { id: 'above6000', label: 'Above ₹6,000' },
  ];

  constructor(private readonly hotelsApi: HotelService) {}

  ngOnInit(): void {
    this.hotelsApi.getAllHotels().subscribe((h) => {
      this.hotels = h;
      this.apply();
    });
  }

  apply(): void {
    this.hotelsApi.searchHotels(this.query).subscribe((h) => {
      const tiered = this.hotelsApi.filterByTier(h, this.tier);
      this.filtered = this.hotelsApi.filterByBudgetAndRating(tiered, this.budget, this.minRating);
    });
  }

  book(h: Hotel): void {
    window.alert(`Booking flow (demo): ${h.name} — no payment gateway in this college build.`);
  }
}
