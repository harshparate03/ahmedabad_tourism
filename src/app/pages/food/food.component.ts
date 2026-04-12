import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  FoodCategory,
  FoodItem,
  FOOD_CATEGORY_LABELS,
  Restaurant,
  RestaurantCategory,
  RESTAURANT_CATEGORY_LABELS,
} from '../../models/tourism.model';
import { FoodService } from '../../services/food.service';
import { FoodCardComponent } from '../../shared/components/food-card/food-card.component';

@Component({
  selector: 'app-food',
  imports: [CommonModule, FormsModule, FoodCardComponent],
  templateUrl: './food.component.html',
  styleUrl: './food.component.css',
})
export class FoodComponent implements OnInit {
  foods: FoodItem[] = [];
  restaurants: Restaurant[] = [];
  private allFoods: FoodItem[] = [];
  private allRestaurants: Restaurant[] = [];
  query = '';
  foodCategory: FoodCategory | 'all' = 'all';
  restaurantCategory: RestaurantCategory | 'all' = 'all';

  readonly restaurantCategoryLabels = RESTAURANT_CATEGORY_LABELS;
  readonly foodCategoryOptions: { id: FoodCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All dishes' },
    ...(Object.keys(FOOD_CATEGORY_LABELS) as FoodCategory[]).map((id) => ({
      id,
      label: FOOD_CATEGORY_LABELS[id],
    })),
  ];
  readonly restaurantCategoryOptions: { id: RestaurantCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All venues' },
    ...(Object.keys(RESTAURANT_CATEGORY_LABELS) as RestaurantCategory[]).map((id) => ({
      id,
      label: RESTAURANT_CATEGORY_LABELS[id],
    })),
  ];

  constructor(private readonly foodService: FoodService) {}

  ngOnInit(): void {
    this.foodService.getFoods().subscribe((f) => {
      this.allFoods = f;
      this.apply();
    });
    this.foodService.getRestaurants().subscribe((r) => {
      this.allRestaurants = r;
      this.apply();
    });
  }

  apply(): void {
    const q = this.query.trim();
    let foods = [...this.allFoods];
    let restaurants = [...this.allRestaurants];
    if (q) {
      const res = this.foodService.searchFoodAndRestaurants(q);
      foods = res.foods;
      restaurants = res.restaurants;
    }
    if (this.foodCategory !== 'all') {
      foods = foods.filter((f) => f.foodCategory === this.foodCategory);
    }
    if (this.restaurantCategory !== 'all') {
      restaurants = restaurants.filter((r) => r.restaurantCategory === this.restaurantCategory);
    }
    this.foods = foods;
    this.restaurants = restaurants;
  }
}
