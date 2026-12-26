
import { Component, inject, Output, EventEmitter } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import {
  debounceTime,
  distinctUntilChanged,
  map
} from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export interface UserFilter {
  name: string;
}

@Component({
  selector: 'app-users-filter',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './users-filter.component.html',
  styleUrl: './users-filter.component.scss'
})
export class UsersFilterComponent {

  private fb = inject(FormBuilder);

  @Output() filterChange = new EventEmitter<UserFilter>();

  filterForm = this.fb.group({
    name: ['']
  });

  constructor() {
    this.filterForm.valueChanges.pipe(
      debounceTime(200),

      map(value => ({
        name: (value.name || '').trim().toLowerCase()
      })),

      distinctUntilChanged(
        (previous, current) =>
          previous.name === current.name
      ),

      takeUntilDestroyed()
    ).subscribe(filters => {
      this.filterChange.emit(filters);
    });
  }

  clearFilters(): void {
    this.filterForm.reset({
      name: ''
    });
  }
}
