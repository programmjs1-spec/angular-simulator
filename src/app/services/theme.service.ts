
import { Injectable, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

import { usePreset } from '@primeuix/themes';

import Aura from '@primeuix/themes/aura';
import Nora from '@primeuix/themes/nora';
import Lara from '@primeuix/themes/lara';

import { StorageService } from './storage.service';

export type ThemePreset = 'Aura' | 'Nora' | 'Lara';

export interface ThemeSettings {
  isDark: boolean;
  preset: ThemePreset;
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'themeSettings';

  private readonly presets = {
    Aura,
    Nora,
    Lara
  };

  private readonly defaultSettings: ThemeSettings = {
    isDark: false,
    preset: 'Aura'
  };

  private settingsSubject: BehaviorSubject<ThemeSettings>;

  settings$;

  constructor(
    private storageService: StorageService,
    @Inject(DOCUMENT) private document: Document
  ) {
    const initialSettings = this.loadSettings();

    this.settingsSubject = new BehaviorSubject<ThemeSettings>(
      initialSettings
    );

    this.settings$ = this.settingsSubject.asObservable();

    this.applySettings(initialSettings);
  }

  get settings(): ThemeSettings {
    return this.settingsSubject.value;
  }

  setDarkMode(isDark: boolean): void {
    this.updateSettings({ isDark });
  }

  setPreset(preset: ThemePreset): void {
    if (!this.presets[preset]) return;

    this.updateSettings({ preset });
  }

  toggleDarkMode(): void {
    this.setDarkMode(!this.settings.isDark);
  }

  private loadSettings(): ThemeSettings {
    const savedSettings =
      this.storageService.getItem<ThemeSettings>(this.storageKey);

    if (!savedSettings) {
      return this.defaultSettings;
    }

    return {
      isDark: typeof savedSettings.isDark === 'boolean'
        ? savedSettings.isDark
        : this.defaultSettings.isDark,

      preset: savedSettings.preset in this.presets
        ? savedSettings.preset
        : this.defaultSettings.preset
    };
  }

  private updateSettings(partialSettings: Partial<ThemeSettings>): void {
    const newSettings: ThemeSettings = {
      ...this.settings,
      ...partialSettings
    };

    this.applySettings(newSettings);

    this.settingsSubject.next(newSettings);

    this.storageService.setItem(this.storageKey, newSettings);
  }

  private applySettings(settings: ThemeSettings): void {
    usePreset(this.presets[settings.preset]);

    this.document.documentElement.classList.toggle(
      'app-dark',
      settings.isDark
    );
  }
}
