import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the store navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('nav h2')?.textContent).toContain('Retail Store');
    expect(compiled.querySelectorAll('.nav-links a').length).toBe(5);
  });

  it('navigates to matching products from the navigation search', async () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    app.searchText = '  watch  ';

    await app.searchProducts();

    expect(TestBed.inject(Router).url).toBe('/products?search=watch');
  });
});
