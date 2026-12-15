
import { Component, OnDestroy } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-live-cricket-score',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './live-cricket-score.html',
  styleUrl: './live-cricket-score.css'
})
export class LiveCricketScore implements OnDestroy {

  // Create BehaviorSubject with initial score 0
  private scoreSubject = new BehaviorSubject<number>(0);

  // Observable for displaying the score
  score$ = this.scoreSubject.asObservable();

  subscriber1Score: number | null = null;
  subscriber2Score: number | null = null;

  subscription1?: Subscription;
  subscription2?: Subscription;

  // Increase score
  addRuns(runs: number) {
    const currentScore = this.scoreSubject.value;
    this.scoreSubject.next(currentScore + runs);
  }

  // Reset score
  resetScore() {
    this.scoreSubject.next(0);
  }

  // First subscriber
  subscribe1() {
    if (this.subscription1) return;

    this.subscription1 = this.scoreSubject.subscribe(score => {
      this.subscriber1Score = score;
    });
  }

  // Second subscriber
  subscribe2() {
    if (this.subscription2) return;

    this.subscription2 = this.scoreSubject.subscribe(score => {
      this.subscriber2Score = score;
    });
  }

  // Unsubscribe when component is destroyed
  ngOnDestroy() {
    this.subscription1?.unsubscribe();
    this.subscription2?.unsubscribe();
  }
}
