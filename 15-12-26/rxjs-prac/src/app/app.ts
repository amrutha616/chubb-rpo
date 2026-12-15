
import { Component } from '@angular/core';
import { CountDown } from './count-down/count-down';

@Component({
  selector: 'app-root',
  imports: [CountDown],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
