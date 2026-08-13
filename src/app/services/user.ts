import { Service, signal } from '@angular/core';

@Service()
export class User {
  userName = signal('Dohko');
}
