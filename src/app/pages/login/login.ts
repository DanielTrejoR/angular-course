import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms"
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { LoginResponse } from '../../interfaces/login-response';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private auth = inject(Auth);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  error = signal<string | null>(null);

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  iniciarSesion() {
     if (this.loginForm.invalid){
      this.loginForm.markAllAsTouched();
      return;
    }

    this.auth.login(
      this.loginForm.controls.email.value,
      this.loginForm.controls.password.value
    ).subscribe({
      next: (response: LoginResponse) => {
        this.auth.setSession(
          response.token,
          response.user
        );

        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.error.set(
          'Correo o contraseña incorrectos'
        );
        }
    });
  }
}
