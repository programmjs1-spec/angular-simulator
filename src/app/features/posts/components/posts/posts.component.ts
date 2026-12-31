
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { TableModule, TableLazyLoadEvent } from 'primeng/table';
import { SkeletonModule } from 'primeng/skeleton';
import { ContextMenuModule, ContextMenu } from 'primeng/contextmenu';
import { ButtonModule } from 'primeng/button';
import { MenuItem } from 'primeng/api';

import { PostService } from '../../services/post.service';
import { MessageService } from '../../../../services/message.service';
import { IPost } from '../../models/post.model';

import { PostEditDialogComponent } from '../post-edit-dialog/post-edit-dialog.component';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [
    TableModule,
    SkeletonModule,
    ContextMenuModule,
    ButtonModule,
    PostEditDialogComponent
  ],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.css'
})
export class PostsComponent {
  private postService = inject(PostService);
  private messageService = inject(MessageService);
  private router = inject(Router);

  posts: IPost[] = [];
  loading = true;
  first = 0;
  rows = 10;
  totalRecords = 0;

  skeletonRows = Array.from({ length: 10 });

  selectedPost: IPost | null = null;
  editDialogVisible = false;

  menuItems: MenuItem[] = [
    {
      label: 'Просмотр',
      icon: 'pi pi-eye',
      command: () => this.viewPost()
    },
    {
      label: 'Редактировать',
      icon: 'pi pi-pencil',
      command: () => this.openEditDialog()
    },
    {
      label: 'Удалить',
      icon: 'pi pi-trash',
      command: () => this.deletePost()
    }
  ];

  loadPosts(event: TableLazyLoadEvent): void {
    this.first = event.first ?? 0;
    this.rows = event.rows ?? this.rows;
    this.loading = true;

    this.postService.getPosts(this.rows, this.first).subscribe({
      next: (response) => {
        this.posts = response.posts;
        this.totalRecords = response.total;
        this.loading = false;
      },
      error: () => {
        this.posts = [];
        this.loading = false;
      }
    });
  }

  onRowDoubleClick(post: IPost): void {
    this.router.navigate(['/posts', post.id]);
  }

  showContextMenu(
    event: MouseEvent,
    post: IPost,
    menu: ContextMenu
  ): void {
    event.preventDefault();
    this.selectedPost = post;
    menu.show(event);
  }

  viewPost(): void {
    if (!this.selectedPost) return;

    this.router.navigate(['/posts', this.selectedPost.id]);
  }

  openEditDialog(): void {
    if (!this.selectedPost) return;

    this.editDialogVisible = true;
  }

  onPostSaved(): void {
    this.messageService.showSuccess('Пост успешно обновлён');

    this.loadPosts({
      first: this.first,
      rows: this.rows
    });
  }

  deletePost(): void {
    if (!this.selectedPost) return;

    const postId = this.selectedPost.id;

    this.postService.deletePost(postId).subscribe({
      next: () => {
        this.posts = this.posts.filter(post => post.id !== postId);
        this.totalRecords--;

        this.messageService.showSuccess('Пост успешно удалён');
        this.selectedPost = null;
      },
      error: () => {}
    });
  }

  createPost(): void {
    this.router.navigate(['/posts/create']);
  }
}
