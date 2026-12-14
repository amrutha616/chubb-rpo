import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  searchText = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {
    this.route.queryParamMap.subscribe(params => {
      this.searchText = params.get('search') ?? '';
    });
  }

  searchProducts(): Promise<boolean> {
    const search = this.searchText.trim();
    this.searchText = search;

    return this.router.navigate(['/products'], {
      queryParams: { search: search || null }
    });
  }
}
