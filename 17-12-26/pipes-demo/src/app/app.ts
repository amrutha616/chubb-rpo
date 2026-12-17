
import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

import { GradePipe } from './pipes/grade-pipe';
import { FileSizePipe } from './pipes/file-size-pipe';
import { DiscountPipe } from './pipes/discount-pipe';

@Component({
  selector: 'app-root',
  imports: [
    GradePipe,
    FileSizePipe,
    DiscountPipe,
    CurrencyPipe
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
