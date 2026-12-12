
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  companyName = 'Retail Store';

  description = 'We are an online retail platform committed to providing quality products at affordable prices. Our goal is to make shopping simple, convenient and enjoyable for everyone.';

  mission = 'To provide customers with quality products, affordable prices and a seamless shopping experience.';

  vision = 'To become a trusted online shopping destination by delivering excellent products and customer service.';

  benefits = [
    'Quality Products',
    'Affordable Prices',
    'Easy Shopping Experience',
    'Reliable Customer Support'
  ];

}
