import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { User } from '../interfaces/user.interface';

@Service()
export class UserService {
  private http = inject(HttpClient)

  obtenerUsuarios() {
      return this.http.get<User[]>(
        'https://jsonplaceholder.typicode.com/users'
      );
    }

    obtenerUsuario(id: number) {
    return this.http.get<User>(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );
  }
}
