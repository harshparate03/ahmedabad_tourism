import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { FoodItem, Hotel, Place, Restaurant } from '../../models/tourism.model';
import { FoodService } from '../../services/food.service';
import { HotelService } from '../../services/hotel.service';
import { PlaceService } from '../../services/place.service';
import { FoodCardComponent } from '../../shared/components/food-card/food-card.component';
import { HotelCardComponent } from '../../shared/components/hotel-card/hotel-card.component';
import { PlaceCardComponent } from '../../shared/components/place-card/place-card.component';

@Component({
  selector: 'app-search',
  imports: [CommonModule, RouterLink, FoodCardComponent, HotelCardComponent, PlaceCardComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class SearchComponent implements OnInit, OnDestroy {
  q = '';
  places: Place[] = [];
  hotels: Hotel[] = [];
  foods: FoodItem[] = [];
  restaurants: Restaurant[] = [];
  private sub?: Subscription;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly placesApi: PlaceService,
    private readonly hotelsApi: HotelService,
    private readonly foodApi: FoodService,
  ) {}

  ngOnInit(): void {
    this.sub = this.route.queryParamMap.subscribe((params) => {
      this.q = params.get('q') ?? '';
      this.run();
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.router.navigate([], { queryParams: { q: value || null }, replaceUrl: true });
  }

  private run(): void {
    this.placesApi.searchPlaces(this.q).subscribe((p) => (this.places = p));
    this.hotelsApi.searchHotels(this.q).subscribe((h) => (this.hotels = h));
    const fr = this.foodApi.searchFoodAndRestaurants(this.q);
    this.foods = fr.foods;
    this.restaurants = fr.restaurants;
  }
}
