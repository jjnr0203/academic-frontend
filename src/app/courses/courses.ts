import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { ReactiveFormsModule, FormGroup, FormBuilder } from "@angular/forms";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { TableModule } from "primeng/table";
import { CoursesService } from "./services/course.service";

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TableModule, InputTextModule, ButtonModule],
  templateUrl: './courses.html'
})
export class Courses implements OnInit {
  courses: any[] = [];
  form: FormGroup;

  constructor(private fb: FormBuilder, private coursesService: CoursesService) {
    this.form = this.fb.group({ title: [''], description: [''] });
  }

  ngOnInit(): void {
    this.coursesService.getCourses().subscribe(data => this.courses = data);
  }

  addCourse(): void {
    this.coursesService.createCourse(this.form.value).subscribe(newCourse => {
      this.courses.push(newCourse);
      this.form.reset();
    });
  }
}
