import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  employeeId: number = 101;
  employeeName: string = 'John Doe';
  designation = 'Software Architect';
  experience: number = 18;
  salary = 85000;
  department = 'IT';
  isDisabled = false;
  website = 'https://angular.dev';
}
