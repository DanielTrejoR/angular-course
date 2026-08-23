import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './user-edit.html',
  styleUrl: './user-edit.css',
})
export class UserEdit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private userService = inject(UserService);
  private fb = inject(FormBuilder);
  loading = signal(false);
  errorMessage = signal('');

  userForm = this.fb.nonNullable.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]]
  });
  private userId!: number;

  constructor(){
    this.userId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.userService.obtenerUsuario(this.userId).subscribe({
      next: (user) => {
        this.userForm.patchValue({
          name: user.name,
          email: user.email
        });
      },
      error: (error) => {
        console.error(error);
      }
    })
  }


  actualizarUsuario() {

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.errorMessage.set('');
    this.userService.actualizarUsuario(
      this.userId,
      this.userForm.getRawValue()
    ).subscribe({
      next: (user) => {
        this.loading.set(false);
        this.router.navigate(['/users'])
      },
      error: (error) => {
        console.error('Error al actualizar', error)
        this.errorMessage.set(
          error.error?.message ?? 'Ocurrió un error al actualizar el usuario'
        );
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
    })

  }
}
