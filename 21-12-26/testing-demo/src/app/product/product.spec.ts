import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Product } from './product';
import { Discount } from '../discount';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('Product', () => {

  let component: Product;
  let fixture: ComponentFixture<Product>;

  const mockDiscount = {
    getDiscountPercentage: vi.fn()
  };

  beforeEach(async () => {

    mockDiscount.getDiscountPercentage.mockReset();

    await TestBed.configureTestingModule({
      imports: [Product],
      providers: [
        { provide: Discount, useValue: mockDiscount }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
    fixture.detectChanges();

  });

  // Test 1: 10% discount
  it('should calculate price with 10% discount', () => {

    mockDiscount.getDiscountPercentage.mockReturnValue(10);

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(1800);

  });

  // Test 2: 25% discount
  it('should calculate price with 25% discount', () => {

    mockDiscount.getDiscountPercentage.mockReturnValue(25);

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(1500);

  });

  // Test 3: 0% discount
  it('should calculate price with 0% discount', () => {

    mockDiscount.getDiscountPercentage.mockReturnValue(0);

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(2000);

  });

  // Test 4: 50% discount
  it('should calculate price with 50% discount', () => {

    mockDiscount.getDiscountPercentage.mockReturnValue(50);

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(1000);

  });

  // Test 5: 100% discount
  it('should calculate price with 100% discount', () => {

    mockDiscount.getDiscountPercentage.mockReturnValue(100);

    component.calculateFinalPrice();

    expect(component.finalPrice).toBe(0);

  });

});