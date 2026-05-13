import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

interface TokenPair {
  access: string;
  refresh: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  password: string;
  password_confirm: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly ACCESS_KEY = 'pulse_access';
  private readonly REFRESH_KEY = 'pulse_refresh';

  private _currentUser = signal<User | null>(null);
  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null);

  constructor(private http: HttpClient, private router: Router) {}

  login(payload: LoginPayload): Observable<TokenPair> {
    return this.http.post<TokenPair>('/api/v1/auth/login/', payload).pipe(
      tap(tokens => this.storeTokens(tokens)),
    );
  }

  register(payload: RegisterPayload): Observable<User> {
    return this.http.post<User>('/api/v1/auth/register/', payload);
  }

  loadCurrentUser(): Observable<User> {
    return this.http.get<User>('/api/v1/auth/me/').pipe(
      tap(user => this._currentUser.set(user)),
    );
  }

  logout(): void {
    localStorage.removeItem(this.ACCESS_KEY);
    localStorage.removeItem(this.REFRESH_KEY);
    this._currentUser.set(null);
    this.router.navigate(['/auth/login']);
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.ACCESS_KEY);
  }

  refreshToken(): Observable<{ access: string }> {
    const refresh = localStorage.getItem(this.REFRESH_KEY);
    return this.http.post<{ access: string }>('/api/v1/auth/token/refresh/', { refresh }).pipe(
      tap(res => localStorage.setItem(this.ACCESS_KEY, res.access)),
    );
  }

  private storeTokens(tokens: TokenPair): void {
    localStorage.setItem(this.ACCESS_KEY, tokens.access);
    localStorage.setItem(this.REFRESH_KEY, tokens.refresh);
  }
}
