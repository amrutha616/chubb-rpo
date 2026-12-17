
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount'
})
export class DiscountPipe implements PipeTransform {

  transform(price: number, percentage: number = 10): number {

    const discountAmount = (price * percentage) / 100;

    return price - discountAmount;
  }
}
