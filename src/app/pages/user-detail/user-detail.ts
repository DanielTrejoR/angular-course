import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { User as UserInterface } from '../../interfaces/user.interface';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-detail',
  imports: [],
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.css',
})
export class UserDetail {
  private route = inject(ActivatedRoute);
  private userService = inject(UserService);
  userId = '';
  user = signal<UserInterface | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);

  constructor() {
    this.loading.set(true)
    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.userService.obtenerUsuario(id).subscribe({
      next: (response) => {
        this.user.set(response)
        this.loading.set(false);
      },
      error: (error) => {
        this.error.set('Error al encontrar usuario')
        this.loading.set(false);
      }
    })
  }
}
