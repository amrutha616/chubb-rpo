import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Products } from './products';

describe('Products', () => {
  let component: Products;
  let fixture: ComponentFixture<Products>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Products],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Products);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a local image for every product', () => {
    fixture.detectChanges();

    const images = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('img')
    );

    expect(images).toHaveLength(component.products.length);
    expect(
      Array.from(images).every(image =>
        image.getAttribute('src')?.startsWith('/images/products/')
      )
    ).toBe(true);
  });
});
