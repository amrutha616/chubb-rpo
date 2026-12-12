import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService, Product } from '../../services/cart';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  title = 'Welcome to Retail Store';

  products = [
    {
      name: 'Laptop',
      price: 55000,
      category: 'Electronics',
      image: '/images/products/laptop.svg'
    },
    {
      name: 'Headphones',
      price: 2000,
      category: 'Electronics',
      image: '/images/products/headphones.svg'
    },
    {
      name: 'Smartphone',
      price: 25000,
      category: 'Electronics',
      image: '/images/products/smartphone.svg'
    }
  ];

  constructor(private cartService: CartService) {}

  addToCart(product: Product) {
    this.cartService.addToCart({
      name: product.name,
      price: product.price,
      category: product.category,
      image: product.image,
    });
  }
}