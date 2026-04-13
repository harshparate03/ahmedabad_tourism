import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, forkJoin, of, from, concatMap, first, map, catchError } from 'rxjs';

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
interface NewsDataResponse { status: string; results: NewsDataArticle[]; }

interface GNewsArticle {
  title: string;
  url: string;
  publishedAt: string;
  description: string | null;
  image: string | null;
  source: { name: string };
}
interface GNewsResponse { articles: GNewsArticle[]; }

/** true when the HTTP error means this key is exhausted / rate-limited */
function isLimitError(err: unknown): boolean {
  if (err instanceof HttpErrorResponse) {
    // 401 = invalid key, 402/403 = plan limit, 429 = rate limit
    return [401, 402, 403, 429].includes(err.status) ||
      (err.status === 200 && typeof err.error === 'object' && err.error?.status === 'error');
  }
  return false;
}

@Injectable({ providedIn: 'root' })
export class NewsService {

  // ── NewsData.io keys — rotated automatically on 401/402/403/429
  private readonly ND_KEYS = [
    'pub_631b5da7633d4c69b5da763b37183214',
    'pub_2234f253d01b4e8abf719432a589707e',
    'pub_af8dbb48a99f4dfb841ecd0a6bfb782f',
    'pub_0bda52d483f14d70a2ed6283d0a02d4e',
    'pub_20fa112517f54ff58d82fa02c2752913',
    'pub_42d9bc04877e47e3bbeee86cade4117a',
  ];

  // ── GNews keys — used as fallback when ALL ND keys are exhausted
  private readonly GN_KEYS = [
    'b4ee896c610d3c0ef1035f3511dc7a7a',
    '238c49e8db20f3d2a9bdbfe06d1732c1',
    '617c9b04ef410a53212f9df1f5a0a7f2',
    '02906d9f9c75ace078459309d56cf9f7',
    '5c8b8d4fef9e907892f508886d496766',
    '9ebf32752f8b116ff7b303eaf8a141f2',
  ];

  // track which keys are exhausted for the current day
  private exhaustedND = new Set<string>();
  private exhaustedGN = new Set<string>();
  private exhaustedDate = '';

  private cache: NewsArticle[] | null = null;
  private cacheTime = 0;
  private cacheDate = '';
  private readonly TTL = 15 * 60 * 1000; // 15 min

  constructor(private readonly http: HttpClient) {}

  clearCache(): void { this.cache = null; this.cacheTime = 0; }

  /** Returns the single most-recently published article. */
  getLatestHeadline(): Observable<NewsArticle | null> {
    return this.getHeadlines().pipe(
      map(articles => articles[0] ?? null),
      catchError(() => of(null))
    );
  }

  getHeadlines(): Observable<NewsArticle[]> {
    // reset exhausted-key sets at day boundary
    const today = new Date().toDateString();
    if (this.exhaustedDate !== today) {
      this.exhaustedND.clear();
      this.exhaustedGN.clear();
      this.exhaustedDate = today;
    }
    if (this.cacheDate !== today) { this.cache = null; this.cacheDate = today; }
    if (this.cache && Date.now() - this.cacheTime < this.TTL) return of(this.cache);

    // ── NewsData.io: try each non-exhausted key in order ──────────────────
    const ndFetch = (params: string, category: NewsArticle['category']): Observable<NewsArticle[]> => {
      const available = this.ND_KEYS.filter(k => !this.exhaustedND.has(k));
      if (!available.length) return of([] as NewsArticle[]);

      return from(available).pipe(
        concatMap(key =>
          this.http.get<NewsDataResponse>(
            `https://newsdata.io/api/1/news?apikey=${key}&language=en&size=10&${params}`
          ).pipe(
            map(res => {
              // NewsData returns status:'error' with HTTP 200 on limit
              if ((res as any).status === 'error') {
                this.exhaustedND.add(key);
                return null;
              }
              return (res.results ?? []).map(a => this.mapND(a, category));
            }),
            catchError((err: unknown) => {
              if (isLimitError(err)) this.exhaustedND.add(key);
              return of(null);
            })
          )
        ),
        first(r => r !== null && (r as NewsArticle[]).length > 0, [] as NewsArticle[]),
        map(r => Array.isArray(r) ? r : [] as NewsArticle[]),
        catchError(() => of([] as NewsArticle[]))
      );
    };

    // ── GNews: try each non-exhausted key in order ────────────────────────
    const gnFetch = (params: string, category: NewsArticle['category']): Observable<NewsArticle[]> => {
      const available = this.GN_KEYS.filter(k => !this.exhaustedGN.has(k));
      if (!available.length) return of([] as NewsArticle[]);

      return from(available).pipe(
        concatMap(key =>
          this.http.get<GNewsResponse>(
            `https://gnews.io/api/v4/search?token=${key}&lang=en&max=10&${params}`
          ).pipe(
            map(res => (res.articles ?? []).map(a => this.mapGN(a, category))),
            catchError((err: unknown) => {
              if (isLimitError(err)) this.exhaustedGN.add(key);
              return of(null);
            })
          )
        ),
        first(r => r !== null && (r as NewsArticle[]).length > 0, [] as NewsArticle[]),
        map(r => Array.isArray(r) ? r : [] as NewsArticle[]),
        catchError(() => of([] as NewsArticle[]))
      );
    };

    // ── Per-category: ND first, auto-fall to GNews if ND returns empty ────
    const fetchCategory = (
      ndParams: string,
      gnParams: string,
      category: NewsArticle['category']
    ): Observable<NewsArticle[]> =>
      ndFetch(ndParams, category).pipe(
        map(articles => articles.length ? articles : null),
        concatMap(result => result ? of(result) : gnFetch(gnParams, category)),
        catchError(() => gnFetch(gnParams, category))
      );

    const globalReq    = fetchCategory(
      'language=en&timeframe=24',
      'q=world+news&lang=en', 'Global');
    const indiaReq     = fetchCategory(
      'country=in&language=en&timeframe=24',
      'q=India+news&country=in&lang=en', 'India');
    const gujaratReq   = fetchCategory(
      'q=Gujarat&country=in&language=en&timeframe=24',
      'q=Gujarat&country=in&lang=en', 'Gujarat');
    const ahmedabadReq = fetchCategory(
      'q=Ahmedabad&country=in&language=en&timeframe=24',
      'q=Ahmedabad&country=in&lang=en', 'Ahmedabad');

    return forkJoin([globalReq, indiaReq, gujaratReq, ahmedabadReq]).pipe(
      map(results => {
        const seen = new Set<string>();
        const all: NewsArticle[] = [];
        for (const batch of results) {
          for (const a of batch) {
            if (a.title && !seen.has(a.link)) { seen.add(a.link); all.push(a); }
          }
        }
        all.sort((a, b) => b.published.getTime() - a.published.getTime());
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

  private mapND(a: NewsDataArticle, category: NewsArticle['category']): NewsArticle {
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

  private mapGN(a: GNewsArticle, category: NewsArticle['category']): NewsArticle {
    const published = new Date(a.publishedAt);
    return {
      title:        a.title,
      link:         a.url,
      published,
      publishedIST: this.toIST(published),
      snippet:      (a.description ?? '').replace(/<[^>]+>/g, '').trim(),
      source:       a.source.name,
      image:        a.image ?? this.FALLBACK[category],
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
