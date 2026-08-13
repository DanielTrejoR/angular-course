import { Component, signal } from '@angular/core';
import { Header } from '../../components/header/header';
import { RouterOutlet, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Sidebar } from "../../components/sidebar/sidebar";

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
  protected readonly userName = signal('Dohko');
  private router = inject(Router);

  irLogin() {
      this.router.navigate(['/login'])
  }
}
