import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  /** Banner slides rendered with *ngFor (structural directive demo). */
  slides = [
    {
      title: 'Heritage that breathes',
      subtitle: 'Old city pols, stepwells, and the Sabarmati story.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Gandhi_Ashram.jpg',
    },
    {
      title: 'Flavours of Gujarat',
      subtitle: 'From Law Garden evenings to thali houses with skyline views.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Law_Garden%2C_Ahmedabad%2C_Gujarat%2C_INDIA.jpg',
    },
    {
      title: 'Plan your weekend',
      subtitle: 'Kankaria sunsets, Science City exhibits, and riverfront walks.',
      image: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Kankaria_Lake%2C_Ahmedabad_2015.jpg',
    },
  ];

  active = 0;

  next(): void {
    this.active = (this.active + 1) % this.slides.length;
  }

  prev(): void {
    this.active = (this.active - 1 + this.slides.length) % this.slides.length;
  }
}
