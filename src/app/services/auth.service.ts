import { Injectable } from '@angular/core';

interface AuthState {
  loggedIn: boolean;
  username: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly storageKey = 'auth';
  private loggedIn = false;
  private username = '';

  constructor() {
    this.loadFromStorage();
  }

  login({ username, password }: { username: string; password: string }): boolean {
    if (username === 'master@lemoncode.net' && password === '12345678') {
      this.loggedIn = true;
      this.username = username;
      this.saveToStorage();
      return true;
    }
    return false;
  }

  logout(): void {
    this.loggedIn = false;
    this.username = '';
    localStorage.removeItem(this.storageKey);
  }

  isLogged(): boolean {
    return this.loggedIn;
  }

  getUsername(): string {
    return this.username;
  }

  private loadFromStorage(): void {
    const stored = localStorage.getItem(this.storageKey);
    if (!stored) {
      return;
    }

    try {
      const state = JSON.parse(stored) as AuthState;
      if (state.loggedIn && state.username) {
        this.loggedIn = true;
        this.username = state.username;
      }
    } catch {
      localStorage.removeItem(this.storageKey);
    }
  }

  private saveToStorage(): void {
    const state: AuthState = {
      loggedIn: this.loggedIn,
      username: this.username,
    };
    localStorage.setItem(this.storageKey, JSON.stringify(state));
  }
}
