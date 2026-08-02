import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DepartmentServices } from '../../core/services/department.services';

@Component({
  selector: 'app-deparment',
  imports: [ReactiveFormsModule],
  templateUrl: './deparment.html',
  styleUrl: './deparment.scss',
})
export class Deparment {
  private departmentService = inject(DepartmentServices);
  departments = this.departmentService.getAll();
  isFormLoad : boolean = false
  addDepartment(){
   this.isFormLoad = true
  }
  toBack(){
    this.isFormLoad = false
  }
}
