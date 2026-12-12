import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { ProductDetails } from './product-details';

describe('ProductDetails', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetails],
      providers: [
        provideRouter([{ path: 'product-details/:id', component: ProductDetails }]),
      ],
    }).compileComponents();
  });

  it('shows the product selected by the route id', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/product-details/103', ProductDetails);
    expect(harness.routeNativeElement?.textContent).toContain('Monitor');
    expect(harness.routeNativeElement?.textContent).toContain('₹12,000');
  });

  it('shows a not-found message for an unknown product id', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/product-details/999', ProductDetails);
    expect(harness.routeNativeElement?.textContent).toContain('Product not found');
  });
});
