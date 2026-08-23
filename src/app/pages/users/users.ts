import { Component, inject, signal } from '@angular/core';
import { User } from '../../interfaces/user.interface';
import { RouterLink } from "@angular/router";
import { UserService } from '../../services/user';

@Component({
  selector: 'app-users',
  imports: [RouterLink],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
  private userService = inject(UserService);
  users = signal<User[]>([]);

  constructor() {
    this.userService.obtenerUsuarios().subscribe({
      next: (users) => {
        console.log(users);
        this.users.set(users);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  eliminarUsuario(id: number) {

    const confirmado = confirm(
      '¿Estás seguro de eliminar este usuario?'
    );

    if (!confirmado) {
      return;
    }

    this.userService.eliminarUsuario(id).subscribe({
      next: () => {
        this.users.update(users =>
          users.filter(user => user.id !== id)
        );
      },

      error: (error) => {
        console.error(
          'Error al eliminar usuario:',
          error
        );
      }
    });
  }
}
