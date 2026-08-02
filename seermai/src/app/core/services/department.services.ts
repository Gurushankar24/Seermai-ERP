import { Injectable, signal } from '@angular/core';
import { Department } from './department.serviceModel';

@Injectable({
  providedIn: 'root',
})
export class  DepartmentServices {
  private departments = signal<Department[]>([
    { id: 1, name: 'Engineering', code: 'ENG', headEmployeeId: 1, active: true },
    { id: 2, name: 'Finance', code: 'FIN', headEmployeeId: null, active: true },
  ]);

  constructor() {
    this.loadDepartments();
  }

  getAll() {
    return this.departments;
  }

  create(data: Omit<Department, 'id'>): Department {
    const newDept: Department = {
      ...data,
      id: this.departments().length + 1,
    };
    this.departments.update(list => [...list, newDept]);
    this.saveDepartments();
    return newDept;
  }

  private loadDepartments() {
    const saved = localStorage.getItem('departments');
    if (saved) {
      this.departments.set(JSON.parse(saved));
    }
  }

  private saveDepartments() {
    localStorage.setItem('departments', JSON.stringify(this.departments()));
  }
}
