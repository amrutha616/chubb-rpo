
import { Component, OnDestroy, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Subscription, filter, interval, map, of, take, toArray } from 'rxjs';
import { Calculator } from './calculator';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnDestroy {

  num1: number = 0;
  num2: number = 0;
  result: number | string = '';

  readonly squareInputs = [1, 2, 3, 4, 5];
  readonly salaries = [32000, 48000, 50000, 55000, 72000];
  squaredNumbers = signal<number[]>([]);
  filteredSalaries = signal<number[]>([]);
  intervalNumbers = signal<number[]>([]);
  multiplesOfFive = signal<number[]>([]);
  evenNumberSquares = signal<number[]>([]);

  private intervalNumbersSubscription?: Subscription;
  private multiplesSubscription?: Subscription;
  private evenSquaresSubscription?: Subscription;

  constructor(private calc: Calculator) {}

  calculateSquares() {
    of(...this.squareInputs).pipe(
      map(number => number * number),
      toArray()
    ).subscribe(values => this.squaredNumbers.set(values));
  }

  filterSalaries() {
    of(...this.salaries).pipe(
      filter(salary => salary > 50000),
      toArray()
    ).subscribe(values => this.filteredSalaries.set(values));
  }

  generateTenNumbers() {
    this.intervalNumbers.set([]);
    this.intervalNumbersSubscription?.unsubscribe();

    this.intervalNumbersSubscription = interval(1000).pipe(
      take(10)
    ).subscribe(value => {
      this.intervalNumbers.update(values => [...values, value]);
    });
  }

  generateMultiplesOfFive() {
    this.multiplesOfFive.set([]);
    this.multiplesSubscription?.unsubscribe();

    this.multiplesSubscription = interval(1000).pipe(
      map(value => (value + 1) * 5),
      take(10)
    ).subscribe(value => {
      this.multiplesOfFive.update(values => [...values, value]);
    });
  }

  generateEvenNumberSquares() {
    this.evenNumberSquares.set([]);
    this.evenSquaresSubscription?.unsubscribe();

    this.evenSquaresSubscription = interval(1000).pipe(
      map(value => value + 1),
      filter(value => value % 2 === 0),
      map(value => value * value),
      take(5)
    ).subscribe(value => {
      this.evenNumberSquares.update(values => [...values, value]);
    });
  }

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

  ngOnDestroy() {
    this.intervalNumbersSubscription?.unsubscribe();
    this.multiplesSubscription?.unsubscribe();
    this.evenSquaresSubscription?.unsubscribe();
  }

}
