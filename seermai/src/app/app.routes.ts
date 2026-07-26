import { Routes } from '@angular/router';
import { Login } from './features/login/login';
import { ButtonDemo } from './features/button-demo/button-demo';
import { authGuard } from './core/guards/auth.guard';
import { AppShell } from './features/shell/app-shell/app-shell';
import { Deparment } from './features/department/deparment';
export const routes: Routes = [
 {
  path: '',
  component: AppShell,
  canActivate: [authGuard],
  children: [
    { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard) },
    { path: 'department', loadComponent: () => import('./features/department/deparment').then(m => m.Deparment) },
   // { path: 'employee', loadComponent: () => import('./features/employee/employee').then(m => m.Employee) },
    // ...rest of your feature routes go here as children, same pattern
  ]
},
{ path: 'login', loadComponent: () => import('./features/login/login').then(m => m.Login) },
  { path: 'buttons', component: ButtonDemo },
];
