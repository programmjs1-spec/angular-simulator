
import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { DatePipe, AsyncPipe } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';

import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { SelectButtonModule } from 'primeng/selectbutton';

import { ThemeService, ThemePreset } from '../../services/theme.service';
import { AuthService } from '../../features/auth/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    DatePipe,
    AsyncPipe,
    FormsModule,
    FontAwesomeModule,
    ToggleSwitchModule,
    SelectButtonModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit, OnDestroy {

  private authService = inject(AuthService);
  private router = inject(Router);

  currentUser$ = this.authService.currentUser$;

  companyName = 'РУМТИБЕТ';

  activeHeaderFeature: 'timer' | 'counter' = 'timer';
  clickCount = 0;
  currentDate = new Date();

  faMoon = faMoon;
  faSun = faSun;

  themeOptions = [
    { label: 'Nora', value: 'Nora' },
    { label: 'Aura', value: 'Aura' },
    { label: 'Lara', value: 'Lara' }
  ];

  private timerId?: ReturnType<typeof setInterval>;

  navItems = [
    { title: 'Главная', link: '/' },
    { title: 'Пользователи', link: '/users' }
  ];

  constructor(public themeService: ThemeService) {}

  ngOnInit(): void {
    this.timerId = setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId !== undefined) {
      clearInterval(this.timerId);
    }
  }

  get headerFeatureButtonText(): string {
    return this.activeHeaderFeature === 'timer'
      ? 'Показать кликер'
      : 'Показать дату';
  }

  toggleHeaderFeature(): void {
    this.activeHeaderFeature =
      this.activeHeaderFeature === 'timer' ? 'counter' : 'timer';
  }

  increaseCount(): void {
    this.clickCount++;
  }

  decreaseCount(): void {
    if (this.clickCount > 0) {
      this.clickCount--;
    }
  }

  onDarkModeChange(isDark: boolean): void {
    this.themeService.setDarkMode(isDark);
  }

  onPresetChange(preset: ThemePreset): void {
    this.themeService.setPreset(preset);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
