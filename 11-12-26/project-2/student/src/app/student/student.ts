
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student {

  @Input() marks = {
    mathematics: 75,
    science: 80,
    english: 85
  };

  @Output() marksChanged = new EventEmitter<{
    mathematics: number;
    science: number;
    english: number;
  }>();

  updateMarks(subject: string, change: number) {

    if (subject === 'mathematics') {
      this.marks.mathematics = Math.max(0, Math.min(100, this.marks.mathematics + change));
    }

    else if (subject === 'science') {
      this.marks.science = Math.max(0, Math.min(100, this.marks.science + change));
    }

    else if (subject === 'english') {
      this.marks.english = Math.max(0, Math.min(100, this.marks.english + change));
    }

    this.marksChanged.emit({ ...this.marks });
  }

  resetMarks() {
    this.marks = {
      mathematics: 75,
      science: 80,
      english: 85
    };

    this.marksChanged.emit({ ...this.marks });
  }
}
