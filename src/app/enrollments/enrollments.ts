import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { ReactiveFormsModule, FormGroup, FormBuilder } from "@angular/forms";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { TableModule } from "primeng/table";
import { EnrollmentsService } from "./services/enrollments.service";

@Component({
  selector: 'app-enrollments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TableModule, InputTextModule, ButtonModule],
  templateUrl: './enrollments.html'
})
export class Enrollments implements OnInit {
  enrollments: any[] = [];
  form: FormGroup;

  constructor(private fb: FormBuilder, private enrollmentsService: EnrollmentsService) {
    this.form = this.fb.group({ studentId: [''], courseId: [''] });
  }

  ngOnInit(): void {
    this.enrollmentsService.getEnrollments().subscribe(data => this.enrollments = data);
  }

  addEnrollment(): void {
    this.enrollmentsService.createEnrollment(this.form.value).subscribe(newEnrollment => {
      this.enrollments.push(newEnrollment);
      this.form.reset();
    });
  }
}
