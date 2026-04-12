import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { FoodService } from '../../../services/food.service';
import { HotelService } from '../../../services/hotel.service';
import { PlaceService } from '../../../services/place.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  /** Summary numbers for tourism modules (service + async demo). */
  totals = signal({ places: 0, hotels: 0, foods: 0, restaurants: 0 });
  loaded = signal(false);
  error = signal<string | null>(null);

  constructor(
    private readonly places: PlaceService,
    private readonly hotels: HotelService,
    private readonly food: FoodService,
  ) {}

  ngOnInit(): void {
    forkJoin({
      places: this.places.getAllPlaces(),
      hotels: this.hotels.getAllHotels(),
      foods: this.food.getFoods(),
      restaurants: this.food.getRestaurants(),
    }).subscribe({
      next: (res) => {
        this.totals.set({
          places: res.places.length,
          hotels: res.hotels.length,
          foods: res.foods.length,
          restaurants: res.restaurants.length,
        });
        this.loaded.set(true);
      },
      error: () => {
        this.error.set('Could not load summary.');
        this.loaded.set(true);
      },
    });
  }
}
