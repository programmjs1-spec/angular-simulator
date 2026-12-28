import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { UpperCasePipe } from '@angular/common';

import { User } from '../../models/user.model';
import { PhoneFormatPipe } from '../../pipes/phone-format.pipe';

import { BoldOnHoverDirective } from '../../directives/bold-on-hover.directive';
import {
  GradientBorderDirective,
  GradientConfiguration
} from '../../directives/gradient-border.directive';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [
    UpperCasePipe,
    PhoneFormatPipe,
    BoldOnHoverDirective,
    GradientBorderDirective
  ],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss'
})
export class UserCardComponent {

  @Input({ required: true }) user!: User;

  @Output() deleteUser = new EventEmitter<number>();

  gradientConfig: GradientConfiguration = {
    delay: 1000,
    colors: [
      '#ff0080',
      '#7928ca',
      '#0070f3',
      '#00dfd8',
      '#ff0080'
    ],
    thickness: '3px'
  };

  onDelete(): void {
    this.deleteUser.emit(this.user.id);
  }
}