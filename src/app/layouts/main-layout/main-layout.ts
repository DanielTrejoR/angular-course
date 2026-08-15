import { Component, signal } from '@angular/core';
import { Header } from '../../components/header/header';
import { RouterOutlet } from '@angular/router';
import { inject } from '@angular/core';
import { Sidebar } from "../../components/sidebar/sidebar";
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-main-layout',
  imports: [
    RouterOutlet,
    Header,
    Sidebar
],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  private auth = inject(Auth);

  ngOnInit() {
    if (this.auth.isLoggedIn()) {

      this.auth.loadUser().subscribe({
        next: (user) => {
          this.auth.setUser(user);
        },
        error: () => {
          this.auth.logout();
        }
      });

    }

  }
}
