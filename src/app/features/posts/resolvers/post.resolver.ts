import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

import { PostService } from '../services/post.service';
import { IPost } from '../models/post.model';

export const postResolver: ResolveFn<IPost> = (route) => {
  const postService = inject(PostService);

  const id = Number(route.paramMap.get('id'));

  return postService.getPost(id);
};