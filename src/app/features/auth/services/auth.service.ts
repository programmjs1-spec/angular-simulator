
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import {
  BehaviorSubject,
  Observable,
  tap,
  map,
  catchError,
  of
} from 'rxjs';

import {
  IAuth,
  IAuthUser,
  IRefreshResponse
} from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);

  private readonly apiUrl = 'https://dummyjson.com/auth';

  private readonly accessTokenKey = 'accessToken';
  private readonly refreshTokenKey = 'refreshToken';

  private currentUserSubject =
    new BehaviorSubject<IAuthUser | null>(null);

  public currentUser$ = this.currentUserSubject.asObservable();

  login(data: IAuth): Observable<IAuthUser> {
    return this.http.post<IAuthUser>(
      `${this.apiUrl}/login`,
      data
    ).pipe(
      tap(user => {
        this.saveTokens(user);
        this.currentUserSubject.next(user);
      })
    );
  }

  getToken(): string | null {
    return localStorage.getItem(this.accessTokenKey);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.refreshTokenKey);
  }

  getCurrentUser(): IAuthUser | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  private saveTokens(tokens: IRefreshResponse): void {
    localStorage.setItem(
      this.accessTokenKey,
      tokens.accessToken
    );

    localStorage.setItem(
      this.refreshTokenKey,
      tokens.refreshToken
    );
  }

  refreshToken(): Observable<string> {
    return this.http.post<IRefreshResponse>(
      `${this.apiUrl}/refresh`,
      {
        refreshToken: this.getRefreshToken(),
        expiresInMins: 30
      }
    ).pipe(
      tap(tokens => {
        this.saveTokens(tokens);
      }),
      map(tokens => tokens.accessToken)
    );
  }

  loadCurrentUser(): Observable<IAuthUser> {
    return this.http.get<Omit<
      IAuthUser,
      'accessToken' | 'refreshToken'
    >>(
      `${this.apiUrl}/me`
    ).pipe(
      map(user => ({
        ...user,
        accessToken: this.getToken() ?? '',
        refreshToken: this.getRefreshToken() ?? ''
      })),
      tap(user => {
        this.currentUserSubject.next(user);
      })
    );
  }

  initialize(): Observable<IAuthUser | null> {
    const token = this.getToken();

    if (!token) {
      return of(null);
    }

    return this.loadCurrentUser().pipe(
      catchError(() => {
        this.logout();
        return of(null);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.accessTokenKey);
    localStorage.removeItem(this.refreshTokenKey);

    this.currentUserSubject.next(null);
  }
}
