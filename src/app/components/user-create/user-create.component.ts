import { Component, inject, Output, EventEmitter } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { User } from '../../models/user.model';
import { BoldOnHoverDirective } from '../../directives/bold-on-hover.directive';
import {
  GradientBorderDirective,
  GradientConfiguration
} from '../../directives/gradient-border.directive';

@Component({
  selector: 'app-user-create',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    BoldOnHoverDirective,
    GradientBorderDirective
  ],
  templateUrl: './user-create.component.html',
  styleUrl: './user-create.component.scss'
})
export class UserCreateComponent {

  private fb = inject(FormBuilder);

  @Output() createUser = new EventEmitter<User>();

  userForm = this.fb.group({
    name: ['', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(100)
    ]],

    username: ['', [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(30)
    ]],

    email: ['', [
      Validators.required,
      Validators.email,
      Validators.maxLength(100)
    ]],

    phone: ['', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(25)
    ]],

    website: ['', [
      Validators.maxLength(100)
    ]],

    street: ['', [
      Validators.required,
      Validators.maxLength(100)
    ]],

    suite: ['', [
      Validators.maxLength(50)
    ]],

    city: ['', [
      Validators.required,
      Validators.maxLength(50)
    ]],

    zipcode: ['', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(10)
    ]],

    lat: ['', Validators.required],

    lng: ['', Validators.required],

    companyName: ['', [
      Validators.required,
      Validators.maxLength(50)
    ]],

    catchPhrase: ['', [
      Validators.maxLength(200)
    ]],

    bs: ['', [
      Validators.maxLength(100)
    ]]
  });

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const formValue = this.userForm.getRawValue();

    const newUser: User = {
      id: Date.now(),

      name: formValue.name || '',
      username: formValue.username || '',
      email: formValue.email || '',
      phone: formValue.phone || '',
      website: formValue.website || '',

      address: {
        street: formValue.street || '',
        suite: formValue.suite || '',
        city: formValue.city || '',
        zipcode: formValue.zipcode || '',

        geo: {
          lat: formValue.lat || '',
          lng: formValue.lng || ''
        }
      },

      company: {
        name: formValue.companyName || '',
        catchPhrase: formValue.catchPhrase || '',
        bs: formValue.bs || ''
      }
    };

    this.createUser.emit(newUser);

    this.userForm.reset();
  }

  gradientConfig: GradientConfiguration = {
  delay: 1000,
  colors: [
    '#00dfd8',
    '#0070f3',
    '#7928ca',
    '#00dfd8'
  ],
  thickness: '2px'
};

}