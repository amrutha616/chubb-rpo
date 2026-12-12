import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartService } from '../../services/cart';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('adds a featured product to the cart', () => {
    const cartService = TestBed.inject(CartService);
    component.addToCart(component.products[0]);

    expect(cartService.getCartItems()).toEqual([
      {
        name: 'Laptop',
        price: 55000,
        category: 'Electronics',
        image: '/images/products/laptop.svg',
        quantity: 1,
      },
    ]);
  });
});
