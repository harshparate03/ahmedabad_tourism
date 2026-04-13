import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  searchText = '';
  isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  constructor(
    readonly user: UserService,
    private readonly router: Router,
  ) {}

  toggleTheme(): void {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('amdavad_theme', next);
    this.isDark = next === 'dark';
    window.dispatchEvent(new Event('themechange'));
  }

  logout(): void {
    this.user.logout();
  }

  runSearch(): void {
    const q = this.searchText.trim();
    void this.router.navigate(['/search'], { queryParams: { q } });
  }
}
