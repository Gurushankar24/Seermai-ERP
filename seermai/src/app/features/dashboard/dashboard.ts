import { Component, inject, computed } from '@angular/core';
import { AuthServices } from '../../core/services/auth.services';
import { ManagerDashboard } from './manager-dashboard/manager-dashboard';
import { EmployeeDashboard } from './employee-dashboard/employee-dashboard';
import { SupervisorDashboard } from './supervisor-dashboard/supervisor-dashboard';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ManagerDashboard,EmployeeDashboard,SupervisorDashboard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  private authService = inject(AuthServices);

  role = computed(() => this.authService.currentUser()?.role);
}