import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../../services/weather.service';
import { HourlyPoint, DailyPoint } from '../../services/weather.service';

interface WxData {
  locationName: string;
  temperatureC: number;
  humidity: number;
  windKmh: number;
  precipPct: number;
  summary: string;
  fetchedAt: Date;
  dailyHigh: number;
  dailyLow: number;
  hourly: HourlyPoint[];
  daily: DailyPoint[];
}

@Component({
  selector: 'app-weather',
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.css',
})
export class WeatherComponent implements OnInit {
  data: WxData | null = null;
  loading = false;
  searchQuery = '';
  gpsLoading = false;
  activeTab: 'temperature' | 'precipitation' | 'wind' = 'temperature';

  constructor(private readonly weather: WeatherService) {}

  ngOnInit(): void {
    this.load(this.weather.getAhmedabadWeather());
  }

  search(): void {
    if (!this.searchQuery.trim()) return;
    this.load(this.weather.getWeatherByCity(this.searchQuery.trim()));
  }

  useGPS(): void {
    if (!navigator.geolocation) return;
    this.gpsLoading = true;
    navigator.geolocation.getCurrentPosition(
      pos => {
        this.gpsLoading = false;
        this.load(this.weather.getWeatherByCoords(pos.coords.latitude, pos.coords.longitude));
      },
      () => { this.gpsLoading = false; }
    );
  }

  private load(obs: ReturnType<WeatherService['getAhmedabadWeather']>): void {
    this.loading = true;
    this.data = null;
    obs.subscribe(d => { this.data = d as WxData; this.loading = false; });
  }

  get theme(): 'clear' | 'cloudy' | 'rain' | 'storm' | 'fog' | 'snow' {
    if (!this.data) return 'clear';
    const s = this.data.summary.toLowerCase();
    if (s.includes('thunder') || s.includes('storm')) return 'storm';
    if (s.includes('rain') || s.includes('shower') || s.includes('drizzle')) return 'rain';
    if (s.includes('snow')) return 'snow';
    if (s.includes('fog')) return 'fog';
    if (s.includes('cloud') || s.includes('overcast') || s.includes('mainly')) return 'cloudy';
    return 'clear';
  }

  wmoIcon(code: number): string {
    if (code === 0)  return 'clear';
    if (code <= 2)   return 'mostly-clear';
    if (code === 3)  return 'cloudy';
    if (code <= 48)  return 'fog';
    if (code <= 67)  return 'rain';
    if (code <= 77)  return 'snow';
    if (code <= 82)  return 'rain';
    if (code === 95) return 'storm';
    return 'cloudy';
  }
}
