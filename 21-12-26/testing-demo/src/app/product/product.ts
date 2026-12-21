import { Component } from '@angular/core';
import { Discount } from '../discount';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {

  price: number = 2000;
  finalPrice: number = 2000;

  constructor(private discountService: Discount) {}

  calculateFinalPrice(): void {

    const discount =
      this.discountService.getDiscountPercentage();

    this.finalPrice =
      this.price - (this.price * discount / 100);
  }

}