import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  IPost,
  IPostResponse,
  CreatePost
} from '../models/post.model';

@Injectable({
  providedIn: 'root'
})
export class PostApiService {

  private http = inject(HttpClient);

  private readonly apiUrl = 'https://dummyjson.com/posts';

  getPosts(limit: number, skip: number): Observable<IPostResponse> {
    const params = new HttpParams()
      .set('limit', limit)
      .set('skip', skip);

    return this.http.get<IPostResponse>(this.apiUrl, { params });
  }

  getPost(id: number): Observable<IPost> {
    return this.http.get<IPost>(`${this.apiUrl}/${id}`);
  }

  createPost(post: CreatePost): Observable<IPost> {
    return this.http.post<IPost>(`${this.apiUrl}/add`, post);
  }

  updatePost(id: number, post: Partial<IPost>): Observable<IPost> {
    return this.http.put<IPost>(`${this.apiUrl}/${id}`, post);
  }

  deletePost(id: number): Observable<IPost> {
    return this.http.delete<IPost>(`${this.apiUrl}/${id}`);
  }
}