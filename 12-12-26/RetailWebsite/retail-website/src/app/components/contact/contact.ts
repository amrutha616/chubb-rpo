
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  contact = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  submitted = false;

  submitForm() {
    this.submitted = true;

    console.log('Contact Details:', this.contact);

    this.contact = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
  }

}
