
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private http = inject(HttpClient);

  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  
  getPosts() {
    return this.http.get<Post[]>(this.apiUrl);
  }

  
  getPostById(id: number) {
    return this.http.get<Post>(`${this.apiUrl}/${id}`);
  }


  createPost(post: { title: string; body: string }) {
    return this.http.post<Post>(this.apiUrl, {
      ...post,
      userId: 1
    });
  }

  updatePost(id: number, post: { title: string; body: string }) {
    return this.http.put<Post>(`${this.apiUrl}/${id}`, {
      ...post,
      id,
      userId: 1
    });
  }

  
  deletePost(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}
