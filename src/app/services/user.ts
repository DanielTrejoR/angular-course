import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { User } from '../interfaces/user.interface';
import { CreateUserInterface } from '../interfaces/create-user.interface';
import { UpdateUserInterface } from '../interfaces/update-user.interface';
import { environment } from '../../environments/environment';

@Service()
export class UserService {
  private http = inject(HttpClient)
  private readonly apiUrl = `${environment.apiUrl}/users`;
  obtenerUsuarios() {
      return this.http.get<User[]>(
        this.apiUrl
      );
    }

    obtenerUsuario(id: number) {
      return this.http.get<User>(
        `${this.apiUrl}/${id}`
      );
    }

    crearUsuario(user: CreateUserInterface) {
      return this.http.post<User>(
        this.apiUrl,
        user
      )
    }

    actualizarUsuario(
      id: number,
      user: UpdateUserInterface
    ) {
      return this.http.put<User>(
        `${this.apiUrl}/${id}`,
        user
      );
    }

    eliminarUsuario(id: number) {
      return this.http.delete<void>(
        `${this.apiUrl}/${id}`
      );
    }
}
