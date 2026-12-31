import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges,
  inject
} from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';

import { PostService } from '../../services/post.service';
import { IPost } from '../../models/post.model';

@Component({
  selector: 'app-post-edit-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    DialogModule,
    ButtonModule
  ],
  templateUrl: './post-edit-dialog.component.html',
  styleUrl: './post-edit-dialog.component.css'
})
export class PostEditDialogComponent implements OnChanges {

  private fb = inject(FormBuilder);
  private postService = inject(PostService);

  @Input() visible = false;
  @Input() post: IPost | null = null;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() saved = new EventEmitter<void>();

  editForm = this.fb.group({
    title: ['', Validators.required],
    tags: ['', Validators.required],
    views: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['post'] && this.post) {
      this.editForm.patchValue({
        title: this.post.title,
        tags: this.post.tags.join(', '),
        views: this.post.views
      });
    }
  }

  closeDialog(): void {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  saveChanges(): void {
    if (!this.post || this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    const formValue = this.editForm.getRawValue();

    this.postService.updatePost(this.post.id, {
      title: formValue.title!,
      tags: formValue.tags!
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0),
      views: Number(formValue.views)
    }).subscribe({
      next: () => {
        this.saved.emit();
        this.closeDialog();
      },
      error: () => {}
    });
  }
}