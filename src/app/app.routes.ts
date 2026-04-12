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
  { path: 'home', component: HomeComponent, title: 'Home | Ahmedabad Tourism' },
  { path: 'places', component: TouristPlacesComponent, title: 'Places | Ahmedabad Tourism' },
  { path: 'places/:id', component: PlaceDetailComponent, title: 'Place | Ahmedabad Tourism' },
  { path: 'food', component: FoodComponent, title: 'Food | Ahmedabad Tourism' },
  { path: 'hotels', component: HotelsComponent, title: 'Hotels | Ahmedabad Tourism' },
  { path: 'news', component: NewsComponent, title: 'News | Ahmedabad Tourism' },
  { path: 'weather', component: WeatherComponent, title: 'Weather | Ahmedabad Tourism' },
  { path: 'contact', component: ContactComponent, title: 'Contact | Ahmedabad Tourism' },
  { path: 'login', component: LoginComponent, title: 'Login | Ahmedabad Tourism' },
  { path: 'signup', component: SignupComponent, title: 'Sign up | Ahmedabad Tourism' },
  { path: 'search', component: SearchComponent, title: 'Search | Ahmedabad Tourism' },
  { path: 'admin', component: AdminComponent, canActivate: [authGuard], title: 'Admin | Ahmedabad Tourism' },
  { path: '**', redirectTo: 'home' },
];
