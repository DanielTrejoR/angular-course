import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms"
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(Auth);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  error = '';

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  iniciarSesion() {
    this.authService.obtenerDatos().subscribe({
      next: (response) => {
        console.log('Respuesta:', response);
        console.log(response.name)
      },
      error: (error) => {
        console.error('Error:', error);
      }
    });
    // if (this.loginForm.invalid){
    //   this.loginForm.markAllAsTouched();
    //   return;
    // }

    // const { email, password } = this.loginForm.getRawValue();

    // const authenticated = this.authService.login(email, password);

    // if (!authenticated) {
    //     this.error = 'El correo o la contraseña son incorrectos.';
    //     return;
    // }
    // this.error = '';

    // this.router.navigate(['/dashboard']);
  }
}
