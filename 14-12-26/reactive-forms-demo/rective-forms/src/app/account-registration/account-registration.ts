
import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'app-account-registration',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './account-registration.html',
  styleUrl: './account-registration.css'
})
export class AccountRegistration {

  registrationForm = new FormGroup({

    username: new FormControl('', [
      Validators.required,
      this.noSpaces
    ]),

    phoneNumber: new FormControl('', [
      Validators.required,
      this.phoneNumberValidator
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ])

  }, {
    validators: this.passwordMatch
  });

  noSpaces(control: AbstractControl): ValidationErrors | null {

    if (control.value?.includes(' ')) {
      return { spacesNotAllowed: true };
    }

    return null;
  }

  passwordMatch(control: AbstractControl): ValidationErrors | null {

    let password = control.get('password')?.value;
    let confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }

  phoneNumberValidator(control: AbstractControl): ValidationErrors | null {

    const value = control.value;

    if (!value) {
      return null;
    }

    if (!/^[1-9][0-9]{9}$/.test(value)) {
      return { invalidPhoneNumber: true };
    }

    return null;
  }

  register() {

    if (this.registrationForm.valid) {
      console.log('Registration Successful');
      console.log(this.registrationForm.value);
    }

  }

}
