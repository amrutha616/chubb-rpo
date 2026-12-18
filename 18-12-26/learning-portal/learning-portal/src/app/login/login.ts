import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html'
})
export class Login {

  username = '';
  password = '';

  constructor(private router: Router) {}

  login() {

    if (this.username === 'emilys' &&
        this.password === 'emilyspass') {

      localStorage.setItem('loggedIn', 'true');

      this.router.navigate(['/dashboard']);

    }
    else {
      alert('Invalid username or password');
    }

  }

}