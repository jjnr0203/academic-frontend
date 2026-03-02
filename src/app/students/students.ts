import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { StudentsService } from './services/students.service';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TableModule, InputTextModule, ButtonModule],
  templateUrl: './students.html',
  styleUrls: ['./students.scss']
})
export class Students implements OnInit {
  students: any[] = [];
  form: FormGroup;

  constructor(private fb: FormBuilder, private studentsService: StudentsService) {
    this.form = this.fb.group({
      name: [''],
      email: ['']
    });
  }

  ngOnInit(): void {
    this.studentsService.getStudents().subscribe(data => this.students = data);
  }

  addStudent(): void {
    this.studentsService.createStudent(this.form.value).subscribe(newStudent => {
      this.students.push(newStudent);
      this.form.reset();
    });
  }
}
