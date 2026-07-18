import { inject, Injectable, signal } from '@angular/core';
import { LoginModel, UserModel } from './auth.serviceModel';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthServices {
 private users: UserModel[] = [
  {
    id: 1,
    username: 'manager',
    password: '123',
    role: 'manager',
    employeeId: 1,
  },
  {
    id: 2,
    username: 'employee',
    password: '123',
    role: 'employee',
    employeeId: 2,
  },
];
  currentUser = signal<UserModel | null>(null);
  private router = inject(Router);

  constructor() {
    this.loadUser();
  }

  login(val: LoginModel): UserModel | undefined {
    const user = this.users.find((u) => u.username === val.username && u.password === val.password);
    console.log(user);
    if (!user) return undefined;
    this.currentUser.set(user);
    this.saveUser(user, 'currentUser');
    return {
      id: user.id,
      username: user.username,
      role: user.role,
      employeeId:user.employeeId
    };
  }

  saveUser(val: UserModel, key: string) {
    localStorage.setItem(`${key}`, JSON.stringify(val));
  }

  logOut() {
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  private loadUser() {
    const saved = localStorage.getItem('currentUser');
    if (saved) {
      this.currentUser.set(JSON.parse(saved));
    }
  }

  createUser(user: Omit<UserModel, 'id'>): UserModel {
  const newUser: UserModel = {
    ...user,
    id: this.users.length + 1,
  };
  this.users.push(newUser);
  return newUser;
}
}
