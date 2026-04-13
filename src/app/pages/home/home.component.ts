import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WeatherDisplay, WeatherService } from '../../services/weather.service';
import { NewsArticle, NewsService } from '../../services/news.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  weather: WeatherDisplay | null = null;
  headline: NewsArticle | null = null;
  headlines: NewsArticle[] = [];
  activeScope: 'All' | 'Ahmedabad' | 'Gujarat' | 'India' | 'Global' = 'All';
  wxLoading = true;
  newsLoading = true;

  readonly scopes: { key: 'All' | 'Ahmedabad' | 'Gujarat' | 'India' | 'Global'; label: string; color: string }[] = [
    { key: 'All',       label: 'All News',        color: '#6b7280' },
    { key: 'Ahmedabad', label: 'Local — Ahmedabad', color: '#f97316' },
    { key: 'Gujarat',   label: 'Regional — Gujarat', color: '#16a34a' },
    { key: 'India',     label: 'National — India',  color: '#1d4ed8' },
    { key: 'Global',    label: 'Global',           color: '#7c3aed' },
  ];

  get filteredHeadlines(): NewsArticle[] {
    if (this.activeScope === 'All') return this.headlines.slice(0, 12);
    return this.headlines.filter(a => a.category === this.activeScope).slice(0, 12);
  }

  constructor(
    private readonly weatherSvc: WeatherService,
    private readonly newsSvc: NewsService,
  ) {}

  ngOnInit(): void {
    this.weatherSvc.getAhmedabadWeather().subscribe(w => {
      this.weather = w;
      this.wxLoading = false;
    });
    this.newsSvc.getHeadlines().subscribe(articles => {
      this.headlines = articles;
      // Live tile strip: top article from Global section (same as /news Global tab, newest first)
      const globalSorted = articles
        .filter(a => a.category === 'Global')
        .sort((a, b) => b.published.getTime() - a.published.getTime());
      this.headline = globalSorted[0] ?? articles[0] ?? null;
      this.newsLoading = false;
    });
  }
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

  wmoEmoji(summary: string): string {
    const s = summary.toLowerCase();
    if (s.includes('thunder') || s.includes('storm')) return '⚡';
    if (s.includes('snow'))    return '❄️';
    if (s.includes('rain') || s.includes('drizzle') || s.includes('shower')) return '🌧️';
    if (s.includes('fog'))     return '🌫️';
    if (s.includes('cloud') || s.includes('overcast') || s.includes('mainly')) return '⛅';
    return '☀️';
  }

  catColor(cat: string): string {
    const map: Record<string, string> = {
      Ahmedabad: '#f97316', Gujarat: '#16a34a', India: '#1d4ed8', Global: '#7c3aed',
    };
    return map[cat] ?? '#64748b';
  }

  timeAgo(date: Date): string {
    const mins = Math.floor((Date.now() - date.getTime()) / 60000);
    if (mins < 1)  return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24)  return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  }

  wxTheme(): string {
    if (!this.weather) return 'wx-clear';
    const s = this.weather.summary.toLowerCase();
    if (s.includes('thunder') || s.includes('storm')) return 'wx-storm';
    if (s.includes('snow'))                            return 'wx-snow';
    if (s.includes('rain') || s.includes('drizzle') || s.includes('shower')) return 'wx-rain';
    if (s.includes('fog'))                             return 'wx-fog';
    if (s.includes('cloud') || s.includes('overcast') || s.includes('mainly')) return 'wx-cloudy';
    return 'wx-clear';
  }

  readonly rainDrops = Array.from({ length: 18 }, (_, i) => {
    const left = (i * 5.5) % 100;
    const delay = (i * 0.17) % 1.4;
    const dur   = 0.7 + (i % 4) * 0.15;
    return `left:${left}%;animation-delay:${delay}s;animation-duration:${dur}s`;
  });

  readonly snowFlakes = Array.from({ length: 14 }, (_, i) => {
    const left  = (i * 7) % 100;
    const delay = (i * 0.3) % 3;
    const dur   = 2.5 + (i % 5) * 0.4;
    const size  = 6 + (i % 4) * 3;
    return `left:${left}%;animation-delay:${delay}s;animation-duration:${dur}s;width:${size}px;height:${size}px`;
  });
}
