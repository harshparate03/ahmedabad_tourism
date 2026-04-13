import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { PlaceService } from '../../services/place.service';
import { UserService } from '../../services/user.service';
import { Place } from '../../models/tourism.model';

const DEFAULT_PHOTO = 'assets/profile.png';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
})
export class AdminComponent implements OnInit {
  profileDraft = { name: '', phone: '', address: '' };
  saved = false;
  favPlaces: Place[] = [];

  constructor(
    readonly users: UserService,
    private readonly favs: FavoritesService,
    private readonly placeService: PlaceService,
  ) {}

  ngOnInit(): void {
    const u = this.users.currentUser();
    if (!u) return;
    this.profileDraft = { name: u.name, phone: u.phone, address: u.address };

    this.placeService.getAllPlaces().subscribe(places => {
      this.favs.favoriteIds$.subscribe(ids => {
        this.favPlaces = places.filter(p => ids.has(p.id));
      });
    });
  }

  hasCustomPhoto(photoUrl: string): boolean {
    return !!photoUrl && photoUrl !== 'assets/profile.png' && !photoUrl.startsWith('http');
  }

  onPhotoChange(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.users.updatePhoto(reader.result as string);
    reader.readAsDataURL(file);
  }

  removePhoto(): void {
    this.users.updatePhoto(DEFAULT_PHOTO);
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src = 'assets/profile.png';
  }

  saveProfile(): void {
    this.users.updateProfile({
      name: this.profileDraft.name,
      phone: this.profileDraft.phone,
      address: this.profileDraft.address,
    });
    this.saved = true;
    setTimeout(() => (this.saved = false), 2000);
  }

  removeFav(event: MouseEvent, id: string): void {
    event.preventDefault();
    event.stopPropagation();
    this.favs.toggle(id);
  }
}
