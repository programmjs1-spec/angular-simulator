
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import {
  faCircleCheck,
  faCircleInfo,
  faTriangleExclamation,
  faCircleXmark,
  faXmark
} from '@fortawesome/free-solid-svg-icons';

import {
  MessageService,
  MessageType
} from '../../services/message.service';

@Component({
  selector: 'app-message',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessageComponent {

  faXmark = faXmark;

  constructor(public messageService: MessageService) {}

  getMessageIcon(type: MessageType) {
    switch (type) {
      case MessageType.SUCCESS:
        return faCircleCheck;

      case MessageType.INFO:
        return faCircleInfo;

      case MessageType.WARN:
        return faTriangleExclamation;

      case MessageType.ERROR:
        return faCircleXmark;

      default:
        return faCircleInfo;
    }
  }

  onCloseMessage(id: string): void {
    this.messageService.closeMessage(id);
  }
}
