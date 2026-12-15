import { Component } from '@angular/core';
import { AccountRegistration } from './account-registration/account-registration';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AccountRegistration],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}