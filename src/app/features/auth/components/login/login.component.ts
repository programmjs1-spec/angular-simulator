import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';

import { AuthService } from '../../services/auth.service';
import { MessageService } from '../../../../services/message.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private messageService = inject(MessageService);

  loading = false;

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  submitLogin(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    this.authService.login({
      username: this.loginForm.controls.username.value!,
      password: this.loginForm.controls.password.value!
    }).subscribe({
      next: () => {
        this.loading = false;
        this.messageService.showSuccess('Вы успешно вошли в систему');
        this.router.navigate(['/']);
      },
      error: () => {
        this.loading = false;
        this.messageService.showError('Неверный логин или пароль');
      }
    });
  }
}