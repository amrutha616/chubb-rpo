import { Component, signal } from '@angular/core';
import { EmployeeForm} from './employee-form/employee-form';

@Component({
  selector: 'app-root',
  imports: [EmployeeForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('forms-demo');
}
