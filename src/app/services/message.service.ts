
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

// Типы сообщений
export enum MessageType {
  SUCCESS = 'Success',
  INFO = 'Info',
  WARN = 'Warn',
  ERROR = 'Error'
}

// Интерфейс сообщения
export interface Message {
  id: string;
  text: string;
  type: MessageType;
}

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  private _messagesSubject = new BehaviorSubject<Message[]>([]);

  public messages$ = this._messagesSubject.asObservable();

  // Добавление сообщения
  private addMessage(text: string, type: MessageType): void {

    const newMessage: Message = {
      id: crypto.randomUUID(),
      text,
      type
    };

    this._messagesSubject.next([
      newMessage,
      ...this._messagesSubject.value
    ]);

    // Автоматическое удаление через 5 секунд
    setTimeout(() => {
      this.closeMessage(newMessage.id);
    }, 5000);
  }

  public showSuccess(text: string): void {
    this.addMessage(text, MessageType.SUCCESS);
  }

  public showInfo(text: string): void {
    this.addMessage(text, MessageType.INFO);
  }

  public showWarn(text: string): void {
    this.addMessage(text, MessageType.WARN);
  }

  public showError(text: string): void {
    this.addMessage(text, MessageType.ERROR);
  }

  // Закрытие сообщения
  public closeMessage(id: string): void {
    this._messagesSubject.next(
      this._messagesSubject.value.filter(
        msg => msg.id !== id
      )
    );
  }
}
