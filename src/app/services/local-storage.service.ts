import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  private readonly STORAGE_KEY = 'users';

  getUsers(): User[] | null {
    const data = localStorage.getItem(this.STORAGE_KEY);

    if (!data) {
      return null;
    }

    try {
      return JSON.parse(data) as User[];
    } catch (error) {
      console.error('Ошибка чтения пользователей из LocalStorage:', error);
      return null;
    }
  }

  saveUsers(users: User[]): void {
    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(users)
    );
  }

  clearUsers(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }
}