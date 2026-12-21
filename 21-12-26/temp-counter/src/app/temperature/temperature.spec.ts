import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Temperature } from './temperature';

describe('Temperature', () => {

  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Temperature]
    }).compileComponents();

    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // 1. Component creation
  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  // 2. Check initial temperature
  it('should have initial temperature as 24', () => {
    expect(component.temperature).toBe(24);
  });

  // 3. Call increase()
  it('should increase temperature by 1', () => {
    component.increase();
    expect(component.temperature).toBe(25);
  });

  // 4. Call decrease()
  it('should decrease temperature by 1', () => {
    component.decrease();
    expect(component.temperature).toBe(23);
  });

  // 5. Increase twice and reset
  it('should reset temperature to 24', () => {
    component.increase();
    component.increase();
    component.reset();

    expect(component.temperature).toBe(24);
  });

  // 6. Maximum temperature limit
  it('should not increase beyond 30', () => {
    component.temperature = 30;
    component.increase();

    expect(component.temperature).toBe(30);
  });

  // 7. Minimum temperature limit
  it('should not decrease below 16', () => {
    component.temperature = 16;
    component.decrease();

    expect(component.temperature).toBe(16);
  });

  // 8. Click Increase button
  it('should display 25 after clicking Increase', () => {
    const button = fixture.nativeElement
      .querySelectorAll('button')[0];

    button.click();
    fixture.detectChanges();

    const heading = fixture.nativeElement
      .querySelector('h1');

    expect(heading.textContent.trim()).toBe('25°C');
  });

  // 9. Click Decrease button
  it('should display 23 after clicking Decrease', () => {
    const button = fixture.nativeElement
      .querySelectorAll('button')[1];

    button.click();
    fixture.detectChanges();

    const heading = fixture.nativeElement
      .querySelector('h1');

    expect(heading.textContent.trim()).toBe('23°C');
  });

  // 10. Click Reset button
  it('should display 24 after clicking Reset', () => {
    const buttons = fixture.nativeElement
      .querySelectorAll('button');

    buttons[0].click();
    buttons[2].click();

    fixture.detectChanges();

    const heading = fixture.nativeElement
      .querySelector('h1');

    expect(heading.textContent.trim()).toBe('24°C');
  });

});