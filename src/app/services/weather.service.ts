import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of, switchMap } from 'rxjs';

interface GeoResult {
  results?: { name: string; country: string; admin1: string; latitude: number; longitude: number }[];
}

interface OpenMeteoResponse {
  current: { temperature_2m: number; relative_humidity_2m: number; weather_code: number; wind_speed_10m: number; precipitation: number; };
  hourly:  { time: string[]; temperature_2m: number[]; weather_code: number[]; precipitation_probability: number[]; wind_speed_10m: number[]; };
  daily:   { time: string[]; temperature_2m_max: number[]; temperature_2m_min: number[]; weather_code: number[]; };
}

export interface HourlyPoint  { time: Date; label: string; tempC: number; code: number; precipPct: number; windKmh: number; }
export interface DailyPoint   { time: Date; dayLabel: string; summary: string; code: number; high: number; low: number; }
export interface WeatherDisplay {
  locationName: string;
  temperatureC: number; humidity: number; windKmh: number; precipPct: number;
  summary: string; fetchedAt: Date; dailyHigh: number; dailyLow: number;
  hourly: HourlyPoint[]; daily: DailyPoint[];
}

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private wxCache = new Map<string, { data: WeatherDisplay; time: number }>();
  private readonly TTL = 10 * 60 * 1000; // 10 min

  constructor(private readonly http: HttpClient) {}

  getWeatherByCity(city: string): Observable<WeatherDisplay> {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    return this.http.get<GeoResult>(geoUrl).pipe(
      switchMap(geo => {
        const r = geo.results?.[0];
        if (!r) throw new Error('City not found');
        const label = [r.name, r.admin1, r.country].filter(Boolean).join(', ');
        return this.fetchWeather(r.latitude, r.longitude, label);
      }),
      catchError(() => of(this.fallback('Unknown location')))
    );
  }

  getWeatherByCoords(lat: number, lon: number, label = 'Current Location'): Observable<WeatherDisplay> {
    return this.fetchWeather(lat, lon, label);
  }

  getAhmedabadWeather(): Observable<WeatherDisplay> {
    return this.fetchWeather(23.0225, 72.5714, 'Ahmedabad, Gujarat, India');
  }

  private fetchWeather(lat: number, lon: number, locationName: string): Observable<WeatherDisplay> {
    const key = `${lat},${lon}`;
    const cached = this.wxCache.get(key);
    if (cached && Date.now() - cached.time < this.TTL) return of(cached.data);

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation` +
      `&hourly=temperature_2m,weather_code,precipitation_probability,wind_speed_10m` +
      `&daily=temperature_2m_max,temperature_2m_min,weather_code` +
      `&timezone=auto&forecast_days=8`;

    return this.http.get<OpenMeteoResponse>(url).pipe(
      map(res => {
        const data = this.mapResponse(res, locationName);
        this.wxCache.set(key, { data, time: Date.now() });
        return data;
      }),
      catchError(() => of(this.fallback(locationName)))
    );
  }

  private mapResponse(res: OpenMeteoResponse, locationName: string): WeatherDisplay {
    const c = res.current;
    const now = new Date();
    const hourly: HourlyPoint[] = [];
    let count = 0;
    for (let i = 0; i < res.hourly.time.length && count < 24; i++) {
      const t = new Date(res.hourly.time[i]);
      if (t >= now) {
        hourly.push({
          time: t, label: count === 0 ? 'Now' : this.fmtHour(t),
          tempC: res.hourly.temperature_2m[i], code: res.hourly.weather_code[i],
          precipPct: res.hourly.precipitation_probability[i],
          windKmh: Math.round(res.hourly.wind_speed_10m[i]),
        });
        count++;
      }
    }
    const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    const daily: DailyPoint[] = res.daily.time.map((t, i) => {
      const d = new Date(t);
      return {
        time: d, dayLabel: d.toDateString() === now.toDateString() ? 'Today' : days[d.getDay()],
        summary: this.describeWmo(res.daily.weather_code[i]), code: res.daily.weather_code[i],
        high: res.daily.temperature_2m_max[i], low: res.daily.temperature_2m_min[i],
      };
    });
    return {
      locationName, temperatureC: c.temperature_2m, humidity: c.relative_humidity_2m,
      windKmh: c.wind_speed_10m, precipPct: c.precipitation ?? 0,
      summary: this.describeWmo(c.weather_code), fetchedAt: now,
      dailyHigh: res.daily.temperature_2m_max[0], dailyLow: res.daily.temperature_2m_min[0],
      hourly, daily,
    };
  }

  describeWmo(code: number): string {
    if (code === 0)  return 'Clear';
    if (code <= 2)   return 'Mainly clear';
    if (code === 3)  return 'Overcast';
    if (code <= 48)  return 'Foggy';
    if (code <= 57)  return 'Drizzle';
    if (code <= 67)  return 'Rain';
    if (code <= 77)  return 'Snow';
    if (code <= 82)  return 'Rain showers';
    if (code <= 86)  return 'Snow showers';
    if (code === 95) return 'Thunderstorm';
    return 'Unsettled';
  }

  private fmtHour(d: Date): string {
    const h = d.getHours();
    return h === 0 ? '12am' : h < 12 ? `${h}am` : h === 12 ? '12pm' : `${h - 12}pm`;
  }

  private fallback(locationName: string): WeatherDisplay {
    const now = new Date();
    return {
      locationName, temperatureC: 29, humidity: 21, windKmh: 10, precipPct: 0,
      summary: 'Clear', fetchedAt: now, dailyHigh: 39, dailyLow: 24,
      hourly: Array.from({ length: 24 }, (_, i) => ({
        time: new Date(now.getTime() + i * 3600000),
        label: i === 0 ? 'Now' : this.fmtHour(new Date(now.getTime() + i * 3600000)),
        tempC: 29 + Math.round(Math.sin(i / 3) * 5), code: 0, precipPct: 0, windKmh: 10,
      })),
      daily: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d, i) => ({
        time: new Date(now.getTime() + i * 86400000), dayLabel: i === 0 ? 'Today' : d,
        summary: 'Clear', code: 0, high: 39 + i, low: 24 + i,
      })),
    };
  }
}
