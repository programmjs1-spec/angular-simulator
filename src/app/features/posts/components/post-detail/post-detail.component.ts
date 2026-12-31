import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

import { IPost } from '../../models/post.model';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [
    CardModule,
    ButtonModule,
    TagModule
  ],
  templateUrl: './post-detail.component.html',
  styleUrl: './post-detail.component.css'
})
export class PostDetailComponent {

  private route = inject(ActivatedRoute);
  private router = inject(Router);

  post: IPost = this.route.snapshot.data['post'];

  goBack(): void {
    this.router.navigate(['/posts']);
  }
}