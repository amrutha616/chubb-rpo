
import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PostService,Post } from '../post';

@Component({
  selector: 'app-post-management',
  imports: [FormsModule],
  templateUrl: './post-management.html',
  styleUrl: './post-management.css'
})
export class PostManagement implements OnInit {

  private postService = inject(PostService);

  // Signals
  posts = signal<Post[]>([]);
  selectedPost = signal<Post | null>(null);
  message = signal('');

  // Input fields
  postId = '';
  title = '';
  body = '';

  updateId = '';
  updateTitle = '';
  updateBody = '';

  deleteId = '';

  ngOnInit() {
    this.getAllPosts();
  }

  // 1. Retrieve all posts
  getAllPosts() {

    this.postService.getPosts().subscribe({

      next: data => {
        this.posts.set(data);
        this.message.set('Posts retrieved successfully');
      },

      error: err => {
        this.message.set('Error retrieving posts');
        console.log(err);
      }

    });

  }

  // 2. Retrieve post by ID
  getPostById() {

    const id = Number(this.postId);

    if (!Number.isInteger(id) || id < 1) {
      this.message.set('Please enter a valid post ID');
      return;
    }

    this.postService.getPostById(id).subscribe({

      next: data => {
        this.selectedPost.set(data);
        this.message.set('Post retrieved successfully');
      },

      error: err => {
        this.selectedPost.set(null);
        this.message.set('Invalid Post ID or post not found');
        console.log(err);
      }

    });

  }

  // 3. Create a post
  createPost() {

    if (!this.title.trim() || !this.body.trim()) {
      this.message.set('Title and Body are required');
      return;
    }

    this.postService.createPost({
      title: this.title,
      body: this.body
    }).subscribe({

      next: data => {
        this.posts.update(posts => [...posts, data]);

        this.message.set('Post created successfully');

        this.title = '';
        this.body = '';
      },

      error: err => {
        this.message.set('Error creating post');
        console.log(err);
      }

    });

  }

  // 4. Update an existing post
  updatePost() {

    const id = Number(this.updateId);

    if (!Number.isInteger(id) || id < 1) {
      this.message.set('Please enter a valid post ID');
      return;
    }

    if (!this.updateTitle.trim() || !this.updateBody.trim()) {
      this.message.set('Title and Body are required');
      return;
    }

    this.postService.updatePost(id, {
      title: this.updateTitle,
      body: this.updateBody
    }).subscribe({

      next: data => {

        this.posts.update(posts =>
          posts.map(post => post.id === id ? data : post)
        );

        this.message.set('Post updated successfully');

      },

      error: err => {
        this.message.set('Error updating post');
        console.log(err);
      }

    });

  }

  // 5. Delete a post
  deletePost() {

    const id = Number(this.deleteId);

    if (!Number.isInteger(id) || id < 1) {
      this.message.set('Please enter a valid post ID');
      return;
    }

    this.postService.deletePost(id).subscribe({

      next: () => {

        this.posts.update(posts =>
          posts.filter(post => post.id !== id)
        );

        this.message.set('Post deleted successfully');

      },

      error: err => {
        this.message.set('Error deleting post');
        console.log(err);
      }

    });

  }

}
