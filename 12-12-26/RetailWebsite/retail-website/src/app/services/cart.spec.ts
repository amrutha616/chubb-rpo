import { TestBed } from '@angular/core/testing';
import { CartService } from './cart';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('adds products and calculates their total', () => {
    const product = { name: 'Laptop', price: 55000, category: 'Electronics' };

    service.addToCart(product);
    service.addToCart(product);

    expect(service.getCartItems()).toEqual([{ ...product, quantity: 2 }]);
    expect(service.getTotal()).toBe(110000);
  });

  it('keeps the quantity at one when decreasing', () => {
    const product = { name: 'Laptop', price: 55000, category: 'Electronics' };
    service.addToCart(product);

    service.decreaseQuantity(product.name);

    expect(service.getCartItems()[0].quantity).toBe(1);
  });
});
