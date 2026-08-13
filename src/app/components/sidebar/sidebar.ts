import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MenuItem } from '../../interfaces/menu.interface';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  menu: MenuItem[] = [
      { label: 'Dashboard', route: '/' },
      { label: 'Productos', route: '/products' },
      { label: 'Usuarios', route: '/users' },
      { label: 'Categorías', route: '/categories' }
    ];

}
