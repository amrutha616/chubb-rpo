
import { Component } from '@angular/core';
import { ShoppingCart } from './shopping-cart/shopping-cart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ShoppingCart],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
