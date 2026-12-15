import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the RxJS exercise title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Operator Exercises');
  });

  it('should calculate the squares of five numbers', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.calculateSquares();

    expect(app.squaredNumbers()).toEqual([1, 4, 9, 16, 25]);
  });

  it('should include only salaries greater than 50000', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.filterSalaries();

    expect(app.filteredSalaries()).toEqual([55000, 72000]);
  });
});
