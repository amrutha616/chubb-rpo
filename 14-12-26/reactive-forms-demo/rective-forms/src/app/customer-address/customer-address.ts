
import { Component } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-customer-address',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './customer-address.html',
  styleUrl: './customer-address.css'
})
export class CustomerAddress {

  customerForm = new FormGroup({
    customerName: new FormControl('Kiran', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    mobileNumber: new FormControl('9876543210', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^[0-9]{10}$/)
      ]
    }),

    addresses: new FormArray<FormControl<string>>([
      new FormControl('Koramangala, Bangalore', {
        nonNullable: true,
        validators: [Validators.required]
      }),
      new FormControl('Whitefield, Bangalore', {
        nonNullable: true,
        validators: [Validators.required]
      })
    ])
  });

  // Access the addresses FormArray
  get addresses(): FormArray<FormControl<string>> {
    return this.customerForm.controls.addresses;
  }

  // Add a new address
  addAddress() {
    if (this.addresses.length < 5) {
      this.addresses.push(
        new FormControl('', {
          nonNullable: true,
          validators: [Validators.required]
        })
      );
    }
  }

  // Remove an address using its index
  removeAddress(index: number) {
    this.addresses.removeAt(index);
  }

  // Remove all addresses
  clearAll() {
    this.addresses.clear();
  }

}
