import { Component } from '@angular/core';

@Component({
  selector: 'app-temperature',
  imports: [],
  templateUrl: './temperature.html',
  styleUrl: './temperature.css'
})
export class Temperature {

  temperature: number = 24;

  increase(): void {
    if (this.temperature < 30) {
      this.temperature++;
    }
  }

  decrease(): void {
    if (this.temperature > 16) {
      this.temperature--;
    }
  }

  reset(): void {
    this.temperature = 24;
  }
}