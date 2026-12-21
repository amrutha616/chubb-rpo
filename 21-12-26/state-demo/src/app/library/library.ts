import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { addBook, borrowBook, resetBooks } from '../library.actions';

@Component({
  selector: 'app-library',
  imports: [],
  templateUrl: './library.html',
  styleUrl: './library.css',
})
export class Library {
  private store = inject(Store);

  addBook() {
    this.store.dispatch(addBook());
  }

  borrowBook() {
    this.store.dispatch(borrowBook());
  }

  reset() {
    this.store.dispatch(resetBooks());
  }
}