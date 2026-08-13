import { Service, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../interfaces/user.interface'

@Service()
export class Auth {
  private _isAuthenticated = signal(false);
  private http = inject(HttpClient);
  login(email: string, password: string): boolean {
    const authenticated =
      email === 'dohko@example.com' &&
      password === '12345678';

      if (authenticated) {
        this.isLoggedIn.set(true);
      }

      return authenticated;
  }
  
  logout() {
    this._isAuthenticated.set(false);
  }
  isLoggedIn() {
    return this._isAuthenticated();
  }
}
