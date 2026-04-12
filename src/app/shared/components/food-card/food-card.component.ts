import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FoodItem } from '../../../models/tourism.model';

@Component({
  selector: 'app-food-card',
  imports: [CommonModule],
  templateUrl: './food-card.component.html',
  styleUrl: './food-card.component.css',
})
export class FoodCardComponent {
  @Input({ required: true }) item!: FoodItem;
}
