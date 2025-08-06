import { HttpClient } from '@angular/common/http';
import { AuthResponse, RegisterRequest } from './../../shared/models/auth';
import { Injectable, signal, computed, inject } from '@angular/core';
import { User } from '../../shared/models/user';
import { lastValueFrom } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  private routerService = inject(Router);

  private apiUrl = 'http://localhost:1337/api';

  private readonly _isLoggedIn = signal<boolean>(false);
  readonly isLoggedIn = computed(() => !!this.currentUser());

  firstCheck = signal<boolean>(false);

  currentUser = signal<User | null>(null);

  login(identifier: string, password: string) {
    if (identifier && password) {
      this.http
        .post<AuthResponse>(
          `${this.apiUrl}/auth/local`,
          {
            identifier,
            password,
          },
          { withCredentials: true }
        )
        .subscribe({
          next: (response) => {
            console.log('Login successful:', response);
            this.currentUser.set(response.user);
            this.routerService.navigate(['/']);
          },
          error: (error) => {
            console.error('Login failed:', error);
          },
        });
    }
  }

  register(credentials: RegisterRequest) {
    this.http
      .post<AuthResponse>(`${this.apiUrl}/auth/local/register`, credentials, {
        withCredentials: true,
      })
      .subscribe({
        next: (response) => {
          console.log('Registration successful:', response);
          this.currentUser.set(response.user);
          this.routerService.navigate(['/']);
        },
        error: (error) => {
          console.error('Registration failed:', error);
        },
      });
  }

  async profile() {
    try {
      const user = await lastValueFrom(
        this.http.get<User>(`${this.apiUrl}/users/me`, {
          withCredentials: true,
        })
      );
      this.currentUser.set(user);
      console.log('User profile fetched:', user);
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
    }
  }

  async checkAuthStatus() {
    if (!this.firstCheck()) {
      await this.profile();
      this.firstCheck.set(true);
    }
  }

  logout(): void {
    this.http
      .delete(`${this.apiUrl}/auth/local`, { withCredentials: true })
      .subscribe({
        next: () => {
          this.currentUser.set(null);
          this.routerService.navigate(['/login']);
        },
        error: (error) => {
          console.error('Logout failed:', error);
        },
      });
  }
}
