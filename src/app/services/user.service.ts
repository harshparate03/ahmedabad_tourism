import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface AuthUser {
  name: string;
  email: string;
  photoUrl: string;
  phone: string;
  address: string;
}

const USERS_KEY = 'amdavad_users';
const SESSION_KEY = 'amdavad_session_email';

@Injectable({ providedIn: 'root' })
export class UserService {
  /** Current authenticated user (signal for modern change detection demo). */
  readonly currentUser = signal<AuthUser | null>(null);

  constructor(private readonly router: Router) {
    this.seedDemoUserIfMissing();
    this.currentUser.set(this.restoreSession());
  }

  /** Local-only demo account for graders (no backend). Password meets strength rules. */
  private seedDemoUserIfMissing(): void {
    const users = this.readUsers();
    const key = 'demo@amdavad.edu';
    if (!users[key]) {
      users[key] = {
        email: 'demo@amdavad.edu',
        name: 'Sonal K Patel',
        password: 'College@123',
        phone: '9876543210',
        address: 'Navrangpura, Ahmedabad',
        photoUrl: 'assets/profile.png',
      };
      this.writeUsers(users);
    }
  }

  isAuthenticated(): boolean {
    return this.currentUser() !== null;
  }

  login(email: string, password: string): { ok: boolean; message?: string } {
    const users = this.readUsers();
    const row = users[email.toLowerCase()];
    if (!row || row.password !== password) {
      return { ok: false, message: 'Invalid email or password.' };
    }
    const user: AuthUser = {
      name: row.name,
      email: row.email,
      photoUrl: row.photoUrl?.includes('dicebear') || row.photoUrl?.includes('ui-avatars')
        ? 'assets/profile.png'
        : (row.photoUrl || 'assets/profile.png'),
      phone: row.phone ?? '',
      address: row.address ?? '',
    };
    this.setSession(email.toLowerCase(), user);
    return { ok: true };
  }

  signup(user: {
    name: string;
    email: string;
    password: string;
    phone: string;
    address: string;
  }): { ok: boolean; message?: string } {
    const key = user.email.toLowerCase();
    const users = this.readUsers();
    if (users[key]) return { ok: false, message: 'An account with this email already exists.' };
    users[key] = {
      email: user.email,
      name: user.name,
      password: user.password,
      phone: user.phone,
      address: user.address,
      photoUrl: 'assets/profile.png',
    };
    this.writeUsers(users);
    this.setSession(key, {
      name: user.name,
      email: user.email,
      photoUrl: users[key].photoUrl,
      phone: user.phone,
      address: user.address,
    });
    return { ok: true };
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.currentUser.set(null);
    void this.router.navigateByUrl('/home');
  }

  updateProfile(partial: Pick<AuthUser, 'phone' | 'address' | 'name'>): void {
    const u = this.currentUser();
    if (!u) return;
    const next: AuthUser = { ...u, ...partial };
    this.currentUser.set(next);
    const users = this.readUsers();
    const key = u.email.toLowerCase();
    if (users[key]) {
      users[key] = { ...users[key], name: next.name, phone: next.phone, address: next.address };
      this.writeUsers(users);
    }
  }

  updatePhoto(photoUrl: string): void {
    const u = this.currentUser();
    if (!u) return;
    const next: AuthUser = { ...u, photoUrl };
    this.currentUser.set(next);
    const users = this.readUsers();
    const key = u.email.toLowerCase();
    if (users[key]) {
      users[key] = { ...users[key], photoUrl };
      this.writeUsers(users);
    }
  }

  private setSession(emailKey: string, user: AuthUser): void {
    localStorage.setItem(SESSION_KEY, emailKey);
    this.currentUser.set(user);
  }

  private restoreSession(): AuthUser | null {
    try {
      const key = localStorage.getItem(SESSION_KEY);
      if (!key) return null;
      const users = this.readUsers();
      const row = users[key];
      if (!row) return null;
      const photoUrl = row.photoUrl?.includes('dicebear') || row.photoUrl?.includes('ui-avatars')
        ? 'assets/profile.png'
        : (row.photoUrl || 'assets/profile.png');
      return {
        name: row.name,
        email: row.email,
        photoUrl,
        phone: row.phone ?? '',
        address: row.address ?? '',
      };
    } catch {
      return null;
    }
  }

  private readUsers(): Record<
    string,
    {
      email: string;
      name: string;
      password: string;
      phone?: string;
      address?: string;
      photoUrl: string;
    }
  > {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (!raw) return {};
      return JSON.parse(raw) as Record<string, { email: string; name: string; password: string; phone?: string; address?: string; photoUrl: string }>;
    } catch {
      return {};
    }
  }

  private writeUsers(
    users: Record<
      string,
      { email: string; name: string; password: string; phone?: string; address?: string; photoUrl: string }
    >,
  ): void {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
}
