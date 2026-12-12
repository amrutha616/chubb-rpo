
import { Injectable } from '@angular/core';

export interface Product {
  name: string;
  price: number;
  category: string;
  image?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems: CartItem[] = [];

  // Add product to cart
  addToCart(product: Product) {

    const existingProduct = this.cartItems.find(
      item => item.name === product.name
    );

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      this.cartItems.push({
        ...product,
        quantity: 1
      });
    }
  }

  // Get all cart items
  getCartItems() {
    return this.cartItems;
  }

  // Remove product
  removeItem(name: string) {
    this.cartItems = this.cartItems.filter(
      item => item.name !== name
    );
  }

  // Calculate total
  getTotal() {
    return this.cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }
  increaseQuantity(name: string) {
  const item = this.cartItems.find(
    item => item.name === name
  );

  if (item) {
    item.quantity++;
  }
}

decreaseQuantity(name: string) {
  const item = this.cartItems.find(
    item => item.name === name
  );

  if (item && item.quantity > 1) {
    item.quantity--;
  }
}

}
