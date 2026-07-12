import { Injectable, signal } from '@angular/core';
import { LoginModel, UserModel } from './auth.serviceModel';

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
    },
    {
      id: 2,
      username: 'employee',
      password: '123',
      role: 'employee',
    },
  ];
  currentUser = signal<string>("")

  login(val: LoginModel): UserModel | undefined {
    const user = this.users.find((u) => u.username === val.username && u.password === val.password);
    console.log(user)
    if (!user) return undefined;
    this.currentUser.set(user.role)
    return {
      id: user.id,
      username: user.username,
      role: user.role,
    };
  }

  saveUser(val: UserModel, key: string) {
    localStorage.setItem(`${key}`, JSON.stringify(val));
  }
}
