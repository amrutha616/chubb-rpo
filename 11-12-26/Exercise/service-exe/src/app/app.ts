
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Calculator } from './calculator';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  num1: number = 0;
  num2: number = 0;
  result: number | string = '';

  constructor(private calc: Calculator) {}

  addition() {
    this.result = this.calc.add(this.num1, this.num2);
  }

  subtraction() {
    this.result = this.calc.sub(this.num1, this.num2);
  }

  multiplication() {
    this.result = this.calc.mul(this.num1, this.num2);
  }

  division() {
    if (this.num2 === 0) {
      this.result = 'Cannot divide by zero';
    } else {
      this.result = this.calc.div(this.num1, this.num2);
    }
  }

}
