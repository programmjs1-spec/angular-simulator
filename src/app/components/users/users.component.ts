import { Component, OnInit, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss' // или .css, в зависимости от вашего проекта
})
export class UsersComponent implements OnInit {
  private userService = inject(UserService);
  users$: Observable<User[]> = this.userService.getUsers();

  ngOnInit(): void {
    this.userService.loadUsers().subscribe();
  }
}
