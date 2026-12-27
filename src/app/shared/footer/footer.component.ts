
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faTelegram,
  faVk,
  faPinterest,
  faSkype
} from '@fortawesome/free-brands-svg-icons';

import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [FormsModule, FontAwesomeModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {

  subscribeEmail = '';

  faTelegram = faTelegram;
  faVk = faVk;
  faPinterest = faPinterest;
  faSkype = faSkype;

  constructor(private messageService: MessageService) {}

  onSubscribe(): void {
    if (!this.subscribeEmail.trim()) {
      return;
    }

    this.messageService.showSuccess(
      'Вы успешно подписались на рассылку!'
    );

    this.subscribeEmail = '';
  }
}
