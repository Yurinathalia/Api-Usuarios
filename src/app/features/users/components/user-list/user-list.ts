import { Component, Inject, OnInit } from '@angular/core';
import { USER_PORT } from '../../../../shared/tokens/tokens';
import { Ports } from '../../../../core/ports/ports';
import { User } from '../../../../core/models/models';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList implements OnInit {

  users: User[] = [];
  cargando = true;
  error = false;

  constructor(@Inject(USER_PORT) private userPort: Ports) { }

  ngOnInit(): void {
    this.userPort.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.cargando = false;
      },
      error: () => {
        this.error = true;
        this.cargando = false;
      }
    });

  }
}
