import { Component } from '@angular/core';
import {
  RouterOutlet,
  RouterLink,
  Router,
  NavigationEnd
} from '@angular/router';

import { filter } from 'rxjs';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './layout.html'
})
export class Layout {

  currentRoute = '';

  constructor(public router: Router) {

    this.currentRoute = this.router.url;

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(event => {
        this.currentRoute = (event as NavigationEnd).urlAfterRedirects;
      });

  }

  get loggedIn() {
    return localStorage.getItem('loggedIn') === 'true';
  }

  logout() {

    localStorage.removeItem('loggedIn');

    this.router.navigate(['/login']);

  }

}