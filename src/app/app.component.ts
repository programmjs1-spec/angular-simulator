import './training';

import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Color } from '../enums/Color';
import { Collection } from '../collection';
import { StorageService } from './services/storage.service';
import { HeaderComponent } from './shared/header/header.component';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './shared/footer/footer.component';
import { MessageComponent } from './shared/message/message.component';
import { LoaderComponent } from './loader/loader.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    RouterOutlet,
    FooterComponent,
    MessageComponent,
    LoaderComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {

  constructor(private storageService: StorageService) {
    console.log(this.isPrimaryColor(Color.Red));

    this.saveLastVisit();
    this.saveVisitCount();

    const numbers = new Collection<number>([10, 20, 30]);
    console.log(numbers.getAll());

    const names = new Collection<string>(['Иван', 'Петр', 'Анна']);
    console.log(names.getAll());
  }

  // Проверка основного цвета
  isPrimaryColor(color: Color): boolean {
    return (
      color === Color.Red ||
      color === Color.Green ||
      color === Color.Blue
    );
  }

  // Сохранение времени последнего посещения
  saveLastVisit(): void {
    this.storageService.setItem<string>(
      'lastVisit',
      new Date().toLocaleString()
    );
  }

  // Счётчик посещений
  saveVisitCount(): void {
    const count = this.storageService.getItem<number>('visitCount') ?? 0;
    this.storageService.setItem<number>('visitCount', count + 1);
  }
}