import { Component, NgZone, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, CommonModule, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'Ahmedabad Tourism';
  isDark = false;

  /*
    Grid math — straight images, equal H = V = diagonal gap = 113px (3cm)
    ───────────────────────────────────────────────────────────────────────
    Strategy: rotate the grid wrapper -45deg, counter-rotate each image +45deg
    so images appear perfectly upright while grid axes become diagonal.

    Square cell T = 209px  (96px img + 113px gap)
    Grid rotated -45deg → diagonal of cell = T×√2 = 295px becomes the
    new screen-axis distance, but edge-to-edge gap stays 113px in all
    visual directions (H, V, diagonal on screen).

    Cols × Rows sized to cover 200%×200% viewport after -45deg rotation:
      cols = ceil(200vw / 209) + 2 ≈ 22
      rows = ceil(200vh / 209) + 2 ≈ 16
      total = 22 × 16 = 352
  */
  readonly items = Array(352).fill(0);

  constructor(private readonly zone: NgZone) {}

  ngOnInit(): void {
    const saved = localStorage.getItem('amdavad_theme') ?? 'light';
    document.documentElement.setAttribute('data-theme', saved);
    this.isDark = saved === 'dark';

    window.addEventListener('themechange', () => {
      this.zone.run(() => {
        this.isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      });
    });
  }
}
