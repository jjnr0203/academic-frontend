import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { ReactiveFormsModule, FormGroup, FormBuilder } from "@angular/forms";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { TableModule } from "primeng/table";
import { TeachersService } from "./services/teachers.service";

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TableModule, InputTextModule, ButtonModule],
  templateUrl: './teachers.html'
})
export class Teachers implements OnInit {
  teachers: any[] = [];
  form: FormGroup;

  constructor(private fb: FormBuilder, private teachersService: TeachersService) {
    this.form = this.fb.group({ name: [''], email: [''] });
  }

  ngOnInit(): void {
    this.teachersService.getTeachers().subscribe(data => this.teachers = data);
  }

  addTeacher(): void {
    this.teachersService.createTeacher(this.form.value).subscribe(newTeacher => {
      this.teachers.push(newTeacher);
      this.form.reset();
    });
  }
}
