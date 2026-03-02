import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { GradesService } from './services/grades.service';

@Component({
  selector: 'app-grades',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TableModule, InputTextModule, ButtonModule],
  templateUrl: './grades.html'
})
export class Grades implements OnInit {
  grades: any[] = [];
  form: FormGroup;

  constructor(private fb: FormBuilder, private gradesService: GradesService) {
    this.form = this.fb.group({
      studentId: [''],
      courseId: [''],
      grade: ['']
    });
  }

  ngOnInit(): void {
    this.gradesService.getGrades().subscribe(data => this.grades = data);
  }

  addGrade(): void {
    this.gradesService.createGrade(this.form.value).subscribe(newGrade => {
      this.grades.push(newGrade);
      this.form.reset();
    });
  }
}
