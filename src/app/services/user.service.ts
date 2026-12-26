
import { Injectable, inject } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  catchError,
  finalize,
  of,
  tap
} from 'rxjs';

import { UserApiService } from './user-api.service';
import { LoaderService } from './loader.service';
import { MessageService } from './message.service';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private userApi = inject(UserApiService);
  private loaderService = inject(LoaderService);
  private messageService = inject(MessageService);

  private usersSubject = new BehaviorSubject<User[]>([]);

  setUsers(users: User[]): void {
    this.usersSubject.next(users);
  }

  getUsers(): Observable<User[]> {
    return this.usersSubject.asObservable();
  }

  loadUsers(): Observable<User[]> {

    this.loaderService.showLoader();

    return this.userApi.getUsers().pipe(

      tap((users) => this.setUsers(users)),

      catchError((error) => {
        this.messageService.showError(
          'Ошибка при загрузке пользователей'
        );

        console.error('Ошибка загрузки пользователей:', error);

        return of([]);
      }),

      finalize(() => {
        this.loaderService.hideLoader();
      })
    );
  }
}
