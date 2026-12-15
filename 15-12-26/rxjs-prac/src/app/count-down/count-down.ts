
import { Component, signal, OnDestroy } from '@angular/core';
import { Subscription, interval, map, take } from 'rxjs';

@Component({
  selector: 'app-count-down',
  imports: [],
  templateUrl: './count-down.html',
  styleUrl: './count-down.css'
})
export class CountDown implements OnDestroy {

  counter = signal(10);

  subscription?: Subscription;

  startObservable() {

    // Stop any previously running countdown
    this.subscription?.unsubscribe();

    // Reset countdown to 10
    this.counter.set(10);

    // Start countdown
    this.subscription = interval(1000).pipe(
      map(value => 10 - value - 1),
      take(10)
    ).subscribe({

      next: value => {
        this.counter.set(value);
      },

      complete: () => {
        console.log('Countdown completed!');
      }

    });

  }

  stopObservable() {

    this.subscription?.unsubscribe();
    this.subscription = undefined;

  }

  ngOnDestroy() {

    this.stopObservable();

  }

}
