import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-create',
  imports: [ReactiveFormsModule],
  templateUrl: './user-create.html',
  styleUrl: './user-create.css',
})
export class UserCreate {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);
  userForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  loading = signal(false);
  errorMessage = signal('');

  crearUsuario() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);

    this.userService.crearUsuario(
      this.userForm.getRawValue()
    ).subscribe({
      next: (user) => {
        this.loading.set(false);
      },
      error: (error) => {
        console.error(error);
        if (error.status === 422) {

          const errors = error.error.errors;

          if (errors?.email) {
            this.userForm.controls.email.setErrors({
              server: errors.email[0]
            });
          }
        }
        this.loading.set(false);
      }
    });
  }
}
