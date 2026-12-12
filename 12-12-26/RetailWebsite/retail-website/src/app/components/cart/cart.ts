
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService, CartItem } from '../../services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {

  cartItems: CartItem[] = [];

  constructor(private cartService: CartService) {
    this.cartItems = this.cartService.getCartItems();
  }

  removeItem(name: string) {
    this.cartService.removeItem(name);
    this.cartItems = this.cartService.getCartItems();
  }

  getTotal() {
    return this.cartService.getTotal();
  }
  increase(name: string) {
  this.cartService.increaseQuantity(name);
}

decrease(name: string) {
  this.cartService.decreaseQuantity(name);
}

}
