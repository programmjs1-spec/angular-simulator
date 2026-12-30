import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';

import { PostService } from '../../services/post.service';
import { CreatePost } from '../../models/post.model';

@Component({
  selector: 'app-post-create',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    InputNumberModule
  ],
  templateUrl: './post-create.component.html',
  styleUrl: './post-create.component.css'
})
export class PostCreateComponent {

  private fb = inject(FormBuilder);
  private postService = inject(PostService);
  private router = inject(Router);

  postForm = this.fb.group({
    title: ['', Validators.required],
    body: ['', Validators.required],
    tags: ['', Validators.required],
    likes: [0, [Validators.required, Validators.min(0)]],
    dislikes: [0, [Validators.required, Validators.min(0)]],
    views: [0, [Validators.required, Validators.min(0)]],
    userId: [1, [Validators.required, Validators.min(1)]]
  });

  submitPost(): void {
    if (this.postForm.invalid) {
      this.postForm.markAllAsTouched();
      return;
    }

    const formValue = this.postForm.getRawValue();

    const newPost: CreatePost = {
      title: formValue.title!,
      body: formValue.body!,
      tags: formValue.tags!
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0),
      reactions: {
        likes: Number(formValue.likes),
        dislikes: Number(formValue.dislikes)
      },
      views: Number(formValue.views),
      userId: Number(formValue.userId)
    };

    this.postService.createPost(newPost).subscribe({
      next: () => {
        this.router.navigate(['/posts']);
      },
      error: () => {
        // При ошибке остаёмся на странице создания.
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/posts']);
  }
}