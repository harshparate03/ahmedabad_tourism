/**
 * Central route table — demonstrates Router configuration, titles, redirects,
 * dynamic params (`places/:id`), and functional route guards (`canActivate`).
 */
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { AdminComponent } from './pages/admin/admin.component';
import { ContactComponent } from './pages/contact/contact.component';
import { FoodComponent } from './pages/food/food.component';
import { HomeComponent } from './pages/home/home.component';
import { HotelsComponent } from './pages/hotels/hotels.component';
import { LoginComponent } from './pages/login/login.component';
import { NewsComponent } from './pages/news/news.component';
import { PlaceDetailComponent } from './pages/place-detail/place-detail.component';
import { SearchComponent } from './pages/search/search.component';
import { SignupComponent } from './pages/signup/signup.component';
import { TouristPlacesComponent } from './pages/tourist-places/tourist-places.component';
import { WeatherComponent } from './pages/weather/weather.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  { path: 'home', component: HomeComponent, title: 'Home | Amdavad Tourism' },
  { path: 'places', component: TouristPlacesComponent, title: 'Places | Amdavad Tourism' },
  { path: 'places/:id', component: PlaceDetailComponent, title: 'Place | Amdavad Tourism' },
  { path: 'food', component: FoodComponent, title: 'Food | Amdavad Tourism' },
  { path: 'hotels', component: HotelsComponent, title: 'Hotels | Amdavad Tourism' },
  { path: 'news', component: NewsComponent, title: 'News | Amdavad Tourism' },
  { path: 'weather', component: WeatherComponent, title: 'Weather | Amdavad Tourism' },
  { path: 'contact', component: ContactComponent, title: 'Contact | Amdavad Tourism' },
  { path: 'login', component: LoginComponent, title: 'Login | Amdavad Tourism' },
  { path: 'signup', component: SignupComponent, title: 'Sign up | Amdavad Tourism' },
  { path: 'search', component: SearchComponent, title: 'Search | Amdavad Tourism' },
  { path: 'admin', component: AdminComponent, canActivate: [authGuard], title: 'Admin | Amdavad Tourism' },
  { path: '**', redirectTo: 'home' },
];
