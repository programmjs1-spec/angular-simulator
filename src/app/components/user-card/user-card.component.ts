import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss'
})
export class UserCardComponent {

  @Input({ required: true }) user!: User;

  @Output() deleteUser = new EventEmitter<number>();

  onDelete(): void {
    this.deleteUser.emit(this.user.id);
  }
}