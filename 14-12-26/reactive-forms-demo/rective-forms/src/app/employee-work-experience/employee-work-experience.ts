
import { Component } from '@angular/core';

import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

type ExperienceForm = {
  companyName: FormControl<string>;
  designation: FormControl<string>;
  yearsOfExperience: FormControl<number>;
  previousSalary: FormControl<number>;
};

@Component({
  selector: 'app-employee-work-experience',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './employee-work-experience.html',
  styleUrl: './employee-work-experience.css'
})

export class EmployeeWorkExperience {

  // Main Employee Form
  employeeForm = new FormGroup({

    employeeName: new FormControl('Vikram Rao', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    email: new FormControl('vikram@example.com', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),

    experiences: new FormArray([
      this.createExperience(
        'Infosys',
        'Software Engineer',
        3,
        45000
      ),

      this.createExperience(
        'Microsoft',
        'Senior Developer',
        4,
        85000
      )
    ])

  });

  // Create one Experience FormGroup
  createExperience(
    companyName = '',
    designation = '',
    years = 0,
    salary = 0
  ): FormGroup<ExperienceForm> {

    return new FormGroup<ExperienceForm>({

      companyName: new FormControl(companyName, {
        nonNullable: true,
        validators: [Validators.required]
      }),

      designation: new FormControl(designation, {
        nonNullable: true,
        validators: [Validators.required]
      }),

      yearsOfExperience: new FormControl(years, {
        nonNullable: true,
        validators: [Validators.required, Validators.min(0)]
      }),

      previousSalary: new FormControl(salary, {
        nonNullable: true,
        validators: [Validators.required, Validators.min(0)]
      })

    });
  }

  // Access the Experience FormArray
  get experiences(): FormArray<FormGroup<ExperienceForm>> {
    return this.employeeForm.controls.experiences;
  }

  // Add a new Experience
  addExperience() {

    this.experiences.push(
      this.createExperience()
    );

  }

  // Remove an Experience
  removeExperience(index: number) {

    this.experiences.removeAt(index);

  }

  // Calculate Total Experience
  get totalExperience(): number {

    return this.experiences.controls.reduce(
      (total, experience) =>
        total + experience.controls.yearsOfExperience.value,
      0
    );

  }

  // Calculate Total Companies
  get totalCompanies(): number {

    return this.experiences.length;

  }

}
