import { Routes } from '@angular/router';
import { Login } from './features/login/login';
import { ButtonDemo } from './features/button-demo/button-demo';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'login', component: Login },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
  },
  { path: 'buttons', component: ButtonDemo },
];
