import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Dashboard } from './features/auth/dashboard/dashboard';
import { ButtonDemo } from './features/button-demo/button-demo';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'buttons', component: ButtonDemo }
];
