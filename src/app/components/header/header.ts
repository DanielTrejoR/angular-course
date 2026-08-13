import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { input } from '@angular/core';
import { output } from '@angular/core';
import { MenuItem } from '../../interfaces/menu.interface';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  userName = input.required<string>();
  menu: MenuItem[] = [
    { label: 'Home', route: '/' },
    { label: 'Login', route: '/login' }
  ];
  loginClick = output<void>();

  onLogin() {
    this.loginClick.emit();
  }
}
