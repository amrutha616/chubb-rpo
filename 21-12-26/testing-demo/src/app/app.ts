// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { Counter } from './counter/counter';
// import { Payroll } from './payroll/payroll';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet,Counter,Payroll],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('testing-demo');
// }
import { Component } from '@angular/core';
import { Product } from './product/product';

@Component({
  selector: 'app-root',
  imports: [Product],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}