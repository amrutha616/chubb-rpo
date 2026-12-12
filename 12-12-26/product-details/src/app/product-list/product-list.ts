
import { Component } from '@angular/core';
import {CurrencyPipe} from '@angular/common';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  stock: number;
  warranty: string;
}

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})

export class ProductList {

  // Array of product objects
  products: Product[] = [
    {
      id: 101,
      name: 'Laptop',
      price: 55000,
      category: 'Electronics',
      description: 'High performance laptop for work and development.',
      stock: 15,
      warranty: '2 Years'
    },
    {
      id: 102,
      name: 'Smartphone',
      price: 25000,
      category: 'Electronics',
      description: 'Smartphone with an advanced camera and processor.',
      stock: 25,
      warranty: '1 Year'
    },
    {
      id: 103,
      name: 'Monitor',
      price: 12000,
      category: 'Accessories',
      description: 'Full HD monitor for desktop computers.',
      stock: 10,
      warranty: '3 Years'
    },
    {
      id: 104,
      name: 'Keyboard',
      price: 1500,
      category: 'Accessories',
      description: 'Comfortable keyboard for everyday typing.',
      stock: 40,
      warranty: '1 Year'
    },
    {
      id: 105,
      name: 'Mouse',
      price: 800,
      category: 'Accessories',
      description: 'Wireless mouse with ergonomic design.',
      stock: 50,
      warranty: '6 Months'
    }
  ];

  // Stores the currently selected product
  selectedProduct: Product | null = null;

  // Function to display product details
  showDetails(product: Product): void {
    this.selectedProduct = product;
  }

  // Function to close product details
  closeDetails(): void {
    this.selectedProduct = null;
  }

}
