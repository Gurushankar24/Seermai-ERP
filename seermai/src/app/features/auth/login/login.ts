import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthServices } from '../../../core/services/auth.services';
import { Router } from '@angular/router';
import { ToastService } from '../../../shared/ui/toast/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private authService = inject(AuthServices);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private toastService = inject(ToastService);

  isLoading = false;
  isAuthenticated = false;

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    remember: [false],
  });

  handleLogin() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    this.isLoading = true;

    // Simulate standard/premium credentials verification delay
    setTimeout(() => {
      const isLoggedIn = this.authService.login({
        username: this.loginForm.get('username')?.value || '',
        password: this.loginForm.get('password')?.value || '',
        remember: this.loginForm.get('remember')?.value || false,
      });

      if (isLoggedIn) {
        this.isLoading = false;
        this.authService.saveUser(isLoggedIn, 'UserInfo');
        this.isAuthenticated = true; // Triggers the door slide CSS transition

        this.toastService.show(
          `Welcome back, ${isLoggedIn.username}. Session established.`,
          'success',
          'Login Successful'
        );

        // Wait 850ms for the sliding doors animation to complete before route navigation
        setTimeout(() => {
          this.navigateDashBoard();
        }, 850);
      } else {
        this.isLoading = false;
        this.toastService.show(
          'Invalid username or password. Please try again.',
          'error',
          'Authentication Failed'
        );
      }
    }, 600);
  }

  navigateDashBoard() {
    this.router.navigate(['/dashboard']);
  }
}
