import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, forkJoin, of, map, catchError } from 'rxjs';

export interface NewsArticle {
  title: string;
  link: string;
  published: Date;
  publishedIST: string;
  snippet: string;
  source: string;
  image: string | null;
  category: 'Global' | 'India' | 'Gujarat' | 'Ahmedabad';
}

interface NewsDataArticle {
  title: string;
  link: string;
  pubDate: string;
  description: string | null;
  image_url: string | null;
  source_name: string;
}

interface NewsDataResponse {
  status: string;
  results: NewsDataArticle[];
}

@Injectable({ providedIn: 'root' })
export class NewsService {
  // NewsData.io — free 200 req/day, real images included
  // Get free key at https://newsdata.io/register
  private readonly NEWSDATA_KEY = 'pub_2234f253d01b4e8abf719432a589707e';

  private cache: NewsArticle[] | null = null;
  private cacheTime = 0;
  private readonly TTL = 15 * 60 * 1000;

  constructor(private readonly http: HttpClient) {}

  clearCache() { this.cache = null; this.cacheTime = 0; }

  getHeadlines(): Observable<NewsArticle[]> {
    if (this.cache && Date.now() - this.cacheTime < this.TTL) return of(this.cache);

    const globalReq = this.http.get<NewsDataResponse>(
      `https://newsdata.io/api/1/news?apikey=${this.NEWSDATA_KEY}&language=en&size=10`
    ).pipe(
      map(res => (res.results ?? []).map(a => this.mapNewsData(a, 'Global'))),
      catchError(() => of([] as NewsArticle[]))
    );

    const indiaReq = this.http.get<NewsDataResponse>(
      `https://newsdata.io/api/1/news?apikey=${this.NEWSDATA_KEY}&country=in&language=en&size=10`
    ).pipe(
      map(res => (res.results ?? []).map(a => this.mapNewsData(a, 'India'))),
      catchError(() => of([] as NewsArticle[]))
    );

    const gujaratReq = this.http.get<NewsDataResponse>(
      `https://newsdata.io/api/1/news?apikey=${this.NEWSDATA_KEY}&q=Gujarat&country=in&language=en&size=10`
    ).pipe(
      map(res => (res.results ?? []).map(a => this.mapNewsData(a, 'Gujarat'))),
      catchError(() => of([] as NewsArticle[]))
    );

    const ahmedabadReq = this.http.get<NewsDataResponse>(
      `https://newsdata.io/api/1/news?apikey=${this.NEWSDATA_KEY}&q=Ahmedabad&country=in&language=en&size=10`
    ).pipe(
      map(res => (res.results ?? []).map(a => this.mapNewsData(a, 'Ahmedabad'))),
      catchError(() => of([] as NewsArticle[]))
    );

    return forkJoin([globalReq, indiaReq, gujaratReq, ahmedabadReq]).pipe(
      map(results => {
        const seen = new Set<string>();
        const all: NewsArticle[] = [];
        for (const batch of results) {
          for (const a of batch) {
            if (a.title && !seen.has(a.link)) { seen.add(a.link); all.push(a); }
          }
        }
        this.cache = all;
        this.cacheTime = Date.now();
        return all;
      }),
      catchError(() => of([] as NewsArticle[]))
    );
  }

  private readonly FALLBACK: Record<NewsArticle['category'], string> = {
    Global:    'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80',
    India:     'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80',
    Gujarat:   'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80',
    Ahmedabad: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=600&q=80',
  };

  private mapNewsData(a: NewsDataArticle, category: NewsArticle['category']): NewsArticle {
    const published = new Date(a.pubDate);
    return {
      title:        a.title,
      link:         a.link,
      published,
      publishedIST: this.toIST(published),
      snippet:      (a.description ?? '').replace(/<[^>]+>/g, '').trim(),
      source:       a.source_name,
      image:        a.image_url ?? this.FALLBACK[category],
      category,
    };
  }


  private toIST(utc: Date): string {
    const d    = new Date(utc.getTime() + 330 * 60 * 1000);
    const dd   = String(d.getUTCDate()).padStart(2, '0');
    const mon  = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getUTCMonth()];
    const hh   = d.getUTCHours();
    const mm   = String(d.getUTCMinutes()).padStart(2, '0');
    const ampm = hh >= 12 ? 'PM' : 'AM';
    const h12  = String(hh % 12 || 12).padStart(2, '0');
    return `${dd} ${mon} ${d.getUTCFullYear()}, ${h12}:${mm} ${ampm}`;
  }
}
