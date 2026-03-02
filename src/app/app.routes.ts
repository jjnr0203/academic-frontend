import { Routes } from '@angular/router';
import { Students } from './students/students';
import { Teachers } from './teachers/teachers';
import { Courses } from './courses/courses';
import { Enrollments } from './enrollments/enrollments';
import { Grades } from './grades/grades';

export const routes: Routes = [
  { path: 'students', component: Students },
  { path: 'teachers', component: Teachers },
  { path: 'courses', component: Courses },
  { path: 'enrollments', component: Enrollments },
  { path: 'grades', component: Grades },
  { path: '', redirectTo: 'students', pathMatch: 'full' }
];
