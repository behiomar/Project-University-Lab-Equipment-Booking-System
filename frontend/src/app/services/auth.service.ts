import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User { id: number; name: string; email: string; role: string; }
export interface AuthResponse { message: string; token: string; user: User; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly apiUrl = 'http://localhost:3000/api';
  private get browser(): boolean { return isPlatformBrowser(this.platformId); }

  register(data: { name: string; email: string; password: string }): Observable<{ message: string; user: User }> {
    return this.http.post<{ message: string; user: User }>(`${this.apiUrl}/auth/register`, data);
  }
  login(data: { email: string; password: string }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, data);
  }
  logout(): void {
    if (this.browser) { localStorage.removeItem('token'); localStorage.removeItem('user'); }
  }
  isLoggedIn(): boolean { return this.browser && !!localStorage.getItem('token'); }
  getUser(): User | null {
    if (!this.browser) return null;
    try { return JSON.parse(localStorage.getItem('user') || 'null') as User | null; }
    catch { return null; }
  }
  saveSession(response: AuthResponse): void {
    if (this.browser) {
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
    }
  }
}
