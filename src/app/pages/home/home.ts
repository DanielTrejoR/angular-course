import { Component, inject, OnInit } from '@angular/core';
import { User } from '../../services/user';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private userService = inject(User);

  users: User[] = [];

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(){
    // this.userService.getUsers().subscribe({

    // })
  }
}
