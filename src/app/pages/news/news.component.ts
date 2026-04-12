import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NewsArticle, NewsService } from '../../services/news.service';

export interface GeoSection {
  key:         NewsArticle['category'];
  label:       string;
  icon:        string;
  color:       string;
  description: string;
  articles:    NewsArticle[];
}

@Component({
  selector: 'app-news',
  imports: [CommonModule],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css',
})
export class NewsComponent implements OnInit {
  sections: GeoSection[] = [
    { key: 'Global',    label: 'Global News',        icon: '', color: '#7c3aed', description: 'International and worldwide stories', articles: [] },
    { key: 'India',     label: 'National - India',   icon: '', color: '#1d4ed8', description: 'India-wide news and national affairs',  articles: [] },
    { key: 'Gujarat',   label: 'Regional - Gujarat', icon: '', color: '#16a34a', description: 'Gujarat state news and updates',        articles: [] },
    { key: 'Ahmedabad', label: 'Local - Ahmedabad',  icon: '', color: '#f97316', description: 'Ahmedabad city news and events',        articles: [] },
  ];

  loading   = true;
  error: string | null = null;
  todayIST  = '';
  activeKey: NewsArticle['category'] | 'All' = 'All';

  constructor(private readonly news: NewsService) {}

  ngOnInit(): void {
    this.todayIST = this.buildIST(new Date());
    setInterval(() => this.todayIST = this.buildIST(new Date()), 60000);

    this.news.clearCache();
    this.news.clearCache();
    this.news.getHeadlines().subscribe({
      next: (articles) => {
        for (const s of this.sections) {
          s.articles = articles
            .filter(a => a.category === s.key)
            .sort((a, b) => b.published.getTime() - a.published.getTime());
        }
        this.loading = false;
      },
      error: () => { this.error = 'Unable to load news.'; this.loading = false; },
    });
  }

  get visibleSections(): GeoSection[] {
    return this.activeKey === 'All'
      ? this.sections
      : this.sections.filter(s => s.key === this.activeKey);
  }

  setActive(key: NewsArticle['category'] | 'All'): void { this.activeKey = key; }

  private buildIST(date: Date): string {
    const d    = new Date(date.getTime() + 330 * 60 * 1000);
    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const mons = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const hh   = d.getUTCHours();
    const mm   = String(d.getUTCMinutes()).padStart(2, '0');
    const ampm = hh >= 12 ? 'PM' : 'AM';
    const h12  = String(hh % 12 || 12).padStart(2, '0');
    return `${days[d.getUTCDay()]}, ${String(d.getUTCDate()).padStart(2,'0')} ${mons[d.getUTCMonth()]} ${d.getUTCFullYear()}, ${h12}:${mm} ${ampm}`;
  }
}
