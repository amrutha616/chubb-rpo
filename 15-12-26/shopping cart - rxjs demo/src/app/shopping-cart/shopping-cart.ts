
import { Component, OnDestroy } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [],
  templateUrl: './shopping-cart.html',
  styleUrl: './shopping-cart.css'
})
export class ShoppingCart implements OnDestroy {

  // Creating BehaviorSubject
  private cartSubject = new BehaviorSubject<number>(0);

  // Creating Observable
  cartObservable = this.cartSubject.asObservable();

  // Subscriptions
  subscriber1?: Subscription;
  subscriber2?: Subscription;

  // Subscriber status
  isSubscriber1Active = false;
  isSubscriber2Active = false;

  // Console messages
  consoleOutput: string[] = [];

  // Get current cart count
  get cartCount(): number {
    return this.cartSubject.value;
  }

  // Add product
  addProduct() {
    this.cartSubject.next(this.cartCount + 1);
  }

  // Remove product
  removeProduct() {
    if (this.cartCount > 0) {
      this.cartSubject.next(this.cartCount - 1);
    }
  }

  // Subscribe or unsubscribe Subscriber 1
  toggleSubscriber1() {

    if (!this.isSubscriber1Active) {

      this.subscriber1 = this.cartObservable.subscribe(
        (count) => {
          this.consoleOutput.push(
            'Subscriber 1 received cart count: ' + count
          );
        }
      );

      this.isSubscriber1Active = true;

    } else {

      this.subscriber1?.unsubscribe();
      this.isSubscriber1Active = false;

      this.consoleOutput.push('Subscriber 1 unsubscribed');
    }
  }

  // Subscribe or unsubscribe Subscriber 2
  toggleSubscriber2() {

    if (!this.isSubscriber2Active) {

      this.subscriber2 = this.cartObservable.subscribe(
        (count) => {
          this.consoleOutput.push(
            'Subscriber 2 received cart count: ' + count
          );
        }
      );

      this.isSubscriber2Active = true;

    } else {

      this.subscriber2?.unsubscribe();
      this.isSubscriber2Active = false;

      this.consoleOutput.push('Subscriber 2 unsubscribed');
    }
  }

  // Reset demo
  resetDemo() {

    this.subscriber1?.unsubscribe();
    this.subscriber2?.unsubscribe();

    this.isSubscriber1Active = false;
    this.isSubscriber2Active = false;

    this.cartSubject.next(0);

    this.consoleOutput = [];
  }

  // Destroy subscriptions
  ngOnDestroy() {

    this.subscriber1?.unsubscribe();
    this.subscriber2?.unsubscribe();

    this.cartSubject.complete();
  }
}
