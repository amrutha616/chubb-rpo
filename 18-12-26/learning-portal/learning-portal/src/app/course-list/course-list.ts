import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './course-list.html'
})
export class CourseList {

  selectedCategory = 'All';

  courses = [
    { id: 101, name: 'Angular Fundamentals', category: 'Development', duration: '40 hours', fee: 5000 },
    { id: 102, name: 'Azure Fundamentals', category: 'Cloud', duration: '24 hours', fee: 4000 },
    { id: 103, name: 'Python Programming', category: 'Development', duration: '30 hours', fee: 3500 },
    { id: 104, name: 'AWS Fundamentals', category: 'Cloud', duration: '25 hours', fee: 4500 },
    { id: 105, name: 'SQL Fundamentals', category: 'Database', duration: '20 hours', fee: 3000 },
    { id: 106, name: 'MongoDB', category: 'Database', duration: '15 hours', fee: 2500 }
  ];

  constructor(private route: ActivatedRoute) {

    this.route.queryParamMap.subscribe(params => {
      this.selectedCategory = params.get('category') || 'All';
    });

  }

  get filteredCourses() {

    if (this.selectedCategory === 'All') {
      return this.courses;
    }

    return this.courses.filter(
      course => course.category === this.selectedCategory
    );

  }

}