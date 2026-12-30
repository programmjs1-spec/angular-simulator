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
import { LocalStorageService } from './local-storage.service';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private userApi = inject(UserApiService);
  private loaderService = inject(LoaderService);
  private messageService = inject(MessageService);
  private localStorageService = inject(LocalStorageService);

  private usersSubject = new BehaviorSubject<User[]>([]);

  setUsers(users: User[]): void {
    this.usersSubject.next(users);
    this.localStorageService.saveUsers(users);
  }

  getUsers(): Observable<User[]> {
    return this.usersSubject.asObservable();
  }

  loadUsers(): Observable<User[]> {

    // Сначала проверяем LocalStorage
    const savedUsers = this.localStorageService.getUsers();

    if (savedUsers !== null) {
      this.usersSubject.next(savedUsers);
      return of(savedUsers);
    }

    // Если данных нет — загружаем с сервера
    this.loaderService.showLoader();

    return this.userApi.getUsers().pipe(

      tap((users) => {
        this.setUsers(users);
      }),

      catchError((error) => {
        if (!(error.status >= 500 && error.status <= 599)) {
          this.messageService.showError(
            'Ошибка при загрузке пользователей'
          );
        }

        console.error('Ошибка загрузки пользователей:', error);

        return of([]);
      }),

      finalize(() => {
        this.loaderService.hideLoader();
      })
    );
  }

  deleteUser(id: number): void {
    const currentUsers = this.usersSubject.value;

    const updatedUsers = currentUsers.filter(
      user => user.id !== id
    );

    this.setUsers(updatedUsers);
  }

  getCurrentUsers(): User[] {
  return this.usersSubject.value;
}
}