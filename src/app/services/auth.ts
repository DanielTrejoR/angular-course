import { Service, signal, computed, inject } from '@angular/core';
import { User } from '../interfaces/user.interface';
import { HttpClient } from '@angular/common/http';
import { LoginResponse } from '../interfaces/login-response';
import { environment } from '../../environments/environment';

@Service()
export class Auth {

  private _isAuthenticated = signal(false);
  private _user = signal<User | null>(null);
  private _token = signal<string | null>(null);
  private http = inject(HttpClient);
  constructor() {
    const token = localStorage.getItem('token');
    if (token) {
      this._token.set(token);
      this._isAuthenticated.set(true);
    }
  }

  login(email: string, password: string){

      return this.http.post<LoginResponse>(
      `${environment.apiUrl}/login`,
        {
          email,
          password
        }
      )
  }

  loadUser() {
    return this.http.get<User>(
      `${environment.apiUrl}/me`
    );
  }

  user(){
    return this._user();
  }

  token() {
    return this._token();
  }

  setUser(user: User) {
    this._user.set(user);
  }

  logout() {
    return this.http.post(
      'http://127.0.0.1:8000/api/logout',
      {}
    );
  }

  clearSession() {
    this._isAuthenticated.set(false);
    this._user.set(null);
    this._token.set(null);

    localStorage.removeItem('token');
  }
  isLoggedIn() {
    return this._isAuthenticated();
  }

  welcomeMessage = computed(() => {
    return this.isLoggedIn()
      ? 'Usuario autenticado'
      : 'Invitado';
  });

  currentUserName = computed(() => {
    return this._user()?.name ?? 'Invitado';
  });

  setSession(
    token: string,
    user: User
  ) {

    this._token.set(token);
    this._user.set(user);
    this._isAuthenticated.set(true);

    localStorage.setItem(
      'token',
      token
    );
  }
}
