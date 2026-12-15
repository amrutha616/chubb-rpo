
import { Component } from '@angular/core';
import { LiveCricketScore } from './live-cricket-score/live-cricket-score';

@Component({
  selector: 'app-root',
  imports: [LiveCricketScore],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
