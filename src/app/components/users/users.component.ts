import { Component, OnInit, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import {
  Observable,
  BehaviorSubject,
  combineLatest,
  map
} from 'rxjs';

import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

import { UserCardComponent } from '../user-card/user-card.component';
import { UserCreateComponent } from '../user-create/user-create.component';
import {
  UsersFilterComponent,
  UserFilter
} from '../users-filter/users-filter.component';

import { PluralPipe } from '../../pipes/plural.pipe';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    AsyncPipe,
    PluralPipe,
    UserCardComponent,
    UserCreateComponent,
    UsersFilterComponent
  ],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent implements OnInit {

  private userService = inject(UserService);

  users$: Observable<User[]> = this.userService.getUsers();

  private filtersSubject = new BehaviorSubject<UserFilter>({
    name: ''
  });

  filteredUsers$ = combineLatest([
    this.users$,
    this.filtersSubject.asObservable()
  ]).pipe(
    map(([users, filters]) => {
      return users.filter(user => {
        const name = (user.name || '').toLowerCase();

        return name.includes(filters.name);
      });
    })
  );

  ngOnInit(): void {
    this.userService.loadUsers().subscribe();
  }

  onDeleteUser(id: number): void {
    this.userService.deleteUser(id);
  }

  onCreateUser(user: User): void {
    const currentUsers = this.userService.getCurrentUsers();

    this.userService.setUsers([
      user,
      ...currentUsers
    ]);
  }

  onFilterChange(filters: UserFilter): void {
    this.filtersSubject.next(filters);
  }
}