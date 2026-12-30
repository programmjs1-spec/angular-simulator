import { Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

import {
  Observable,
  catchError,
  finalize,
  throwError
} from 'rxjs';

import { PostApiService } from './post-api.service';
import { LoaderService } from '../../../services/loader.service';
import { MessageService } from '../../../services/message.service';

import {
  IPost,
  IPostResponse,
  CreatePost
} from '../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private postApi = inject(PostApiService);
  private loaderService = inject(LoaderService);
  private messageService = inject(MessageService);

  private activeRequests = 0;

  private execute<T>(
    request: Observable<T>,
    errorMessage: string
  ): Observable<T> {

    if (this.activeRequests === 0) {
      this.loaderService.showLoader();
    }

    this.activeRequests++;

    return request.pipe(
      catchError((error: unknown) => {

        if (
          !(
            error instanceof HttpErrorResponse &&
            error.status >= 500 &&
            error.status <= 599
          )
        ) {
          this.messageService.showError(errorMessage);
        }

        return throwError(() => error);
      }),

      finalize(() => {
        this.activeRequests--;

        if (this.activeRequests === 0) {
          this.loaderService.hideLoader();
        }
      })
    );
  }

  getPosts(limit: number, skip: number): Observable<IPostResponse> {
    return this.execute(
      this.postApi.getPosts(limit, skip),
      'Не удалось загрузить список постов'
    );
  }

  getPost(id: number): Observable<IPost> {
    return this.execute(
      this.postApi.getPost(id),
      'Не удалось загрузить пост'
    );
  }

  createPost(post: CreatePost): Observable<IPost> {
    return this.execute(
      this.postApi.createPost(post),
      'Не удалось создать пост'
    );
  }

  updatePost(id: number, post: Partial<IPost>): Observable<IPost> {
    return this.execute(
      this.postApi.updatePost(id, post),
      'Не удалось обновить пост'
    );
  }

  deletePost(id: number): Observable<IPost> {
    return this.execute(
      this.postApi.deletePost(id),
      'Не удалось удалить пост'
    );
  }
}