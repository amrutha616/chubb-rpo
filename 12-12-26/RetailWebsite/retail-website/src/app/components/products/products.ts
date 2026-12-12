
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService, Product } from '../../services/cart';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  searchText = '';

  products: Product[] = [
    { name: 'Laptop', price: 55000, category: 'Electronics', image: '/images/products/laptop.svg' },
    { name: 'Headphones', price: 2000, category: 'Electronics', image: '/images/products/headphones.svg' },
    { name: 'Smartphone', price: 25000, category: 'Electronics', image: '/images/products/smartphone.svg' },
    { name: 'Watch', price: 3000, category: 'Accessories', image: '/images/products/watch.svg' },
    { name: 'Shoes', price: 2500, category: 'Fashion', image: '/images/products/shoes.svg' },
    { name: 'Backpack', price: 1500, category: 'Accessories', image: '/images/products/backpack.svg' }
  ];

  get filteredProducts() {
    return this.products.filter(product =>
      product.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  constructor(private cartService: CartService) {}

  addToCart(product: Product) {
    this.cartService.addToCart(product);

    alert(product.name + ' added to cart!');
  }
}
