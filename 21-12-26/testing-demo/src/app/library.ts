import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Library {
  private availableBooks: number = 50;

  getAvailableBooks(): number {
    return this.availableBooks;
  }

  addBooks(quantity: number): void {
    if (quantity > 0) {
      this.availableBooks += quantity;
    }
  }

  borrowBooks(quantity: number): void {
    if (quantity > 0 && quantity <= this.availableBooks) {
      this.availableBooks -= quantity;
    }
  }

  returnBooks(quantity: number): void {
    if (quantity > 0) {
      this.availableBooks += quantity;
    }
  }

  isAvailable(quantity: number): boolean {
    return quantity > 0 && quantity <= this.availableBooks;
  }
}