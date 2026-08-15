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
}
