import { Component, inject } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { MenuItem } from '../../interfaces/menu.interface';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private auth = inject(Auth);
  private router = inject(Router)
  welcomeMessage = this.auth.welcomeMessage;
  currentUserName = this.auth.currentUserName;

  menu: MenuItem[] = [
    { label: 'Home', route: '/' },
  ];

  logout() {
    this.auth.logout().subscribe({
      next: () => this.finishLogout(),
      error: () => this.finishLogout()
    });
  }

  private finishLogout() {
    this.auth.clearSession();
    this.router.navigate(['/login']);
  }
}
