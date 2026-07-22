import { Component, inject, computed } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthServices } from '../../../core/services/auth.services';

interface NavItem {
  label: string;
  path: string;
  roles: ('supervisor' | 'manager' | 'employee')[];
}

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
})
export class AppShell {
  private authService = inject(AuthServices);

  currentUser = this.authService.currentUser;

  private allNavItems: NavItem[] = [
    { label: 'Dashboard', path: '/dashboard', roles: ['supervisor', 'manager', 'employee'] },
    { label: 'Employees', path: '/employee', roles: ['supervisor', 'manager'] },
    { label: 'Departments', path: '/department', roles: ['supervisor', 'manager'] },
    { label: 'Attendance', path: '/attendance', roles: ['supervisor', 'manager', 'employee'] },
    { label: 'Leave', path: '/leave', roles: ['supervisor', 'manager', 'employee'] },
    { label: 'Payroll', path: '/payroll', roles: ['supervisor', 'manager', 'employee'] },
    { label: 'Settings', path: '/settings', roles: ['supervisor', 'manager', 'employee'] },
  ];

  visibleNavItems = computed(() => {
    const role = this.authService.currentUser()?.role;
    if (!role) return [];
    return this.allNavItems.filter(item => item.roles.includes(role));
  });

  logout() {
    this.authService.logOut();
  }
}