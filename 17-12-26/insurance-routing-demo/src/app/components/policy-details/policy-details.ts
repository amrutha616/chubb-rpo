import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-policy-details',
  imports: [],
  templateUrl: './policy-details.html',
  styleUrl: './policy-details.css'
})
export class PolicyDetails {

  policyId: string | null = '';

  constructor(private route: ActivatedRoute) {
    this.policyId = this.route.snapshot.paramMap.get('id');
  }

}