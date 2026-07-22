import { inject, Injectable, signal } from '@angular/core';
import { Employee } from './employee.serviceModel';
import { AuthServices } from './auth.services';

@Injectable({ providedIn: 'root' })
export class EmployeeServices {
  private authService = inject(AuthServices);
  private employees = signal<Employee[]>([
    {
      id: 1,
      name: 'Arjun Kumar',
      email: 'arjun@seermai.com',
      departmentId: 1,
      managerId: null,
      status: 'active',
      joiningDate: '2024-01-15',
    },
    {
      id: 2,
      name: 'Divya Rajan',
      email: 'divya@seermai.com',
      departmentId: 2,
      managerId: 1,
      status: 'active',
      joiningDate: '2024-03-10',
    },
  ]);
  
    constructor() {
    this.loadEmployees();
  }

  getAll() {}
  getById(id: number) {}
  //create(employee: Employee) { }
  update(id: number, changes: Partial<Employee>) {}
  deactivate(id: number) {} // not delete — matches your "Deactivate Employee" requirement

  private loadEmployees() {
    const saved = localStorage.getItem('employees');
    if (saved) {
      this.employees.set(JSON.parse(saved));
    }
  }

  private saveEmployees() {
    localStorage.setItem('employees', JSON.stringify(this.employees()));
  }
  
  create(
    employeeData: Omit<Employee, 'id'>,
    username: string,
    password: string,
    role: 'employee' | 'manager',
  ): Employee {
    const newEmployee: Employee = {
      ...employeeData,
      id: this.employees().length + 1,
    };

    this.employees.update((list) => [...list, newEmployee]);

    this.authService.createUser({
      username,
      password,
      role,
      employeeId: newEmployee.id,
    });

    return newEmployee;
  }
}
