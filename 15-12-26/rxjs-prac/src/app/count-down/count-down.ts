
import { Component, signal, OnDestroy } from '@angular/core';
import { Subscription, filter, interval, map, take } from 'rxjs';

@Component({
  selector: 'app-count-down',
  imports: [],
  templateUrl: './count-down.html',
  styleUrl: './count-down.css'
})
export class CountDown implements OnDestroy {

  counter = signal(0);

  subscription?: Subscription;

  startObservable() {
    this.subscription?.unsubscribe();
    this.counter.set(0);

    /*/let employees = [
      { name: 'John', age: 30 },
      { name: 'Jane', age: 25 },
      { name: 'Bob', age: 35 }
    ];
    let observable = from(employees);/*/

    this.subscription = interval(1000).pipe(
      map(value => value + 1),
      filter(value => value % 2 === 0),
      take(5)
    ).subscribe({
      next: value => this.counter.set(value),
      complete: () => {
        console.log('Completed');
      }

    });

  }

  stopObservable() {

    this.subscription?.unsubscribe();

  }

  ngOnDestroy() {

    this.stopObservable();

  }

}
