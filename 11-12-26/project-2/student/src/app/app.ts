
import { Component } from '@angular/core';
import { Student } from './student/student';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Student],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  studentName = 'Arjun Kumar';

  marks = {
    mathematics: 75,
    science: 80,
    english: 85
  };

  get totalMarks(): number {
    return this.marks.mathematics +
           this.marks.science +
           this.marks.english;
  }

  get percentage(): number {
    return (this.totalMarks / 300) * 100;
  }

  get result(): string {
    return this.percentage >= 40 ? 'PASS' : 'FAIL';
  }

  updateMarks(updatedMarks: {
    mathematics: number;
    science: number;
    english: number;
  }) {
    this.marks = updatedMarks;
  }
}
